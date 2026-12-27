param([switch]$SelfTest, [string]$WorkspaceRoot)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
[System.Windows.Forms.Application]::EnableVisualStyles()

$projectRoot = if ($WorkspaceRoot) { $WorkspaceRoot } else { Split-Path -Parent $PSScriptRoot }
$runtimeDir = Join-Path $projectRoot '.local-tools/preview-connection'
[IO.Directory]::CreateDirectory($runtimeDir) | Out-Null
$launcherLock = $null
if (-not $SelfTest) {
  try {
    $launcherLock = [IO.File]::Open((Join-Path $runtimeDir 'window.lock'), [IO.FileMode]::OpenOrCreate, [IO.FileAccess]::ReadWrite, [IO.FileShare]::None)
  } catch {
    $windowShell = New-Object -ComObject WScript.Shell
    $windowShell.AppActivate('CodeHome · 一键连接') | Out-Null
    return
  }
}
$utf8 = New-Object Text.UTF8Encoding($false)
$marker = Join-Path $runtimeDir 'workspace.json'
[IO.File]::WriteAllText($marker, (@{ root = $projectRoot } | ConvertTo-Json -Compress), $utf8)
$logFile = Join-Path $runtimeDir 'connection.log'
$nodeDirectory = Get-ChildItem -LiteralPath (Join-Path $projectRoot '.local-tools') -Filter 'node-v*-win-x64' -Directory |
  Sort-Object Name -Descending | Select-Object -First 1
$node = if ($nodeDirectory) { Join-Path $nodeDirectory.FullName 'node.exe' } else { $null }
$python = Get-Command python.exe -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source -First 1
if ($python -like '*WindowsApps*') { $python = $null }
$cli = Join-Path $projectRoot '.local-tools/html-canvas/bin/html-canvas.mjs'
$canvasBoard = & (Join-Path $projectRoot 'scripts/canvas-board.ps1') -ProjectRoot $projectRoot
$siteUrl = 'http://127.0.0.1:4412/design-samples/index-extended/index.html?view=continuous#projects'
$canvasUrl = 'http://127.0.0.1:4312/'
$extraBoards = @(
  @{ Name = '开屏原版画板'; Port = 4313; Version = '11-opening-crossing' },
  @{ Name = '黑白漫画画板'; Port = 4314; Version = '16-ink-run' }
)
$services = @(
  @{ Name = '网站预览'; Port = 4412; Base = 'http://127.0.0.1:4412'; Ready = $false; RetryAt = [datetime]::MinValue; Process = $null; Detail = '' },
  @{ Name = 'HTML Canvas'; Port = 4312; Base = 'http://127.0.0.1:4312'; Ready = $false; RetryAt = [datetime]::MinValue; Process = $null; Detail = '' }
 )
$services[1].Board = $canvasBoard
foreach ($boardSetting in $extraBoards) {
  $boardPath = & (Join-Path $projectRoot 'scripts/canvas-board.ps1') -ProjectRoot $projectRoot -Version $boardSetting.Version
  $services += @{ Name = $boardSetting.Name; Port = $boardSetting.Port; Base = ('http://127.0.0.1:' + $boardSetting.Port); Board = $boardPath; Ready = $false; RetryAt = [datetime]::MinValue; Process = $null; Detail = '' }
}
$script:autoOpen = $true
$script:checking = $false

function Write-ConnectionLog([string]$Message) {
  $line = (Get-Date -Format 'HH:mm:ss') + '  ' + $Message
  [IO.File]::AppendAllText($logFile, $line + [Environment]::NewLine, $utf8)
  if ($script:history) {
    $script:history.AppendText($line + [Environment]::NewLine)
    $script:history.SelectionStart = $script:history.TextLength
    $script:history.ScrollToCaret()
  }
}

function Read-LocalResponse([string]$Url) {
  $response = $null
  $reader = $null
  try {
    $request = [Net.HttpWebRequest]::Create($Url)
    $request.Proxy = $null
    $request.Timeout = 650
    $request.ReadWriteTimeout = 650
    $response = $request.GetResponse()
    $reader = New-Object IO.StreamReader($response.GetResponseStream(), [Text.Encoding]::UTF8)
    return $reader.ReadToEnd()
  } catch { return $null }
  finally {
    if ($reader) { $reader.Dispose() }
    if ($response) { $response.Dispose() }
  }
}

function Test-ConnectionService($Service) {
  if ($Service.Port -eq 4412) {
    $reply = Read-LocalResponse ($Service.Base + '/.local-tools/preview-connection/workspace.json')
    if (-not $reply) { return $false }
    try { return (($reply | ConvertFrom-Json).root -eq $projectRoot) } catch { return $false }
  }
  # The official registry identifies the folder served by HTML Canvas.
  $registryDir = if ($env:HTML_CANVAS_RUNTIME_DIR) { $env:HTML_CANVAS_RUNTIME_DIR } else { Join-Path ([IO.Path]::GetTempPath()) 'html-canvas-servers' }
  $matched = $false
  foreach ($entry in @(Get-ChildItem -LiteralPath $registryDir -Filter '*.json' -ErrorAction SilentlyContinue)) {
    try {
      $registration = [IO.File]::ReadAllText($entry.FullName) | ConvertFrom-Json
      if ($registration.root.TrimEnd('\','/') -eq $Service.Board.TrimEnd('\','/') -and
          $registration.url -eq $Service.Base) { $matched = $true; break }
    } catch {}
  }
  if (-not $matched) { return $false }
  $boardReply = Read-LocalResponse ($Service.Base + '/api/board')
  if (-not $boardReply) { return $false }
  try { return (($boardReply | ConvertFrom-Json).name -eq (Split-Path -Leaf $Service.Board)) } catch { return $false }
}

function Test-LocalPort([int]$Port) {
  $socket = New-Object Net.Sockets.TcpClient
  try {
    $pending = $socket.BeginConnect('127.0.0.1', $Port, $null, $null)
    if (-not $pending.AsyncWaitHandle.WaitOne(180)) { return $false }
    $socket.EndConnect($pending)
    return $true
  } catch { return $false }
  finally { $socket.Dispose() }
}

function Start-ConnectionService($Service) {
  $Service.RetryAt = (Get-Date).AddSeconds(20)
  if (Test-LocalPort $Service.Port) {
    throw ('端口 ' + $Service.Port + ' 已被其他服务占用。可点击“查看日志”了解详情。')
  }
  $output = Join-Path $runtimeDir ($Service.Port.ToString() + '.out.log')
  $errors = Join-Path $runtimeDir ($Service.Port.ToString() + '.err.log')
  if ($Service.Port -eq 4412) {
    if (-not $python) { throw '找不到 Python。请安装 Python 3 并启用 PATH 后重新打开本窗口。' }
    $Service.Process = Start-Process -FilePath $python -ArgumentList @('-u','-m','http.server','4412','--bind','127.0.0.1') -WorkingDirectory $projectRoot -WindowStyle Hidden -PassThru -RedirectStandardOutput $output -RedirectStandardError $errors
  } else {
    if (-not $node -or -not (Test-Path -LiteralPath $cli)) { throw '当前副本缺少本地 HTML Canvas 或 Node，请查看 prototypes/README.md 中的初始化说明。' }
    $Service.Process = Start-Process -FilePath $node -ArgumentList @(('"' + $cli + '"'), ('"' + $Service.Board + '"'), '--reuse','--no-open','--port',$Service.Port.ToString()) -WorkingDirectory $projectRoot -WindowStyle Hidden -PassThru -RedirectStandardOutput $output -RedirectStandardError $errors
  }
  Write-ConnectionLog ('正在启动 ' + $Service.Name + '，端口 ' + $Service.Port)
}

function Update-Connections {
  if ($script:checking) { return }
  $script:checking = $true
  try {
    foreach ($service in $services) {
      $previous = $service.Ready
      $service.Ready = Test-ConnectionService $service
      if ($service.Ready) {
        $service.Detail = '已连接'
        if (-not $previous) { Write-ConnectionLog ($service.Name + ' 已就绪  ' + $service.Base) }
      } elseif ((Get-Date) -ge $service.RetryAt) {
        try {
          Start-ConnectionService $service
          $service.Detail = '正在连接…'
        } catch {
          $service.Detail = $_.Exception.Message
          Write-ConnectionLog ($service.Name + '  ' + $service.Detail)
        }
      }
      if ($service.Label) {
        $service.Label.Text = $service.Name + '    ' + $service.Detail
        $service.Label.ForeColor = if ($service.Ready) { [Drawing.Color]::FromArgb(26,124,91) } else { [Drawing.Color]::FromArgb(156,87,25) }
      }
    }
    $allReady = @($services | Where-Object { -not $_.Ready }).Count -eq 0
    $openSite.Enabled = $services[0].Ready
    $openCanvas.Enabled = $services[1].Ready
    $openOriginal.Enabled = $services[2].Ready
    $openManga.Enabled = $services[3].Ready
    if ($allReady) {
      $headline.Text = '连接就绪，可以开始了'
      if ($script:autoOpen -and -not $SelfTest) {
        $script:autoOpen = $false
        Start-Process $siteUrl
        Start-Process $canvasUrl
        Start-Process $services[2].Base
        Start-Process $services[3].Base
      }
    } else { $headline.Text = '正在为你建立本地连接' }
  } finally { $script:checking = $false }
}

$form = New-Object Windows.Forms.Form
$form.Text = 'CodeHome · 一键连接'
$form.ClientSize = New-Object Drawing.Size(670, 590)
$form.MinimumSize = New-Object Drawing.Size(610, 620)
$form.StartPosition = 'CenterScreen'
$form.Font = New-Object Drawing.Font('Microsoft YaHei UI', 10)
$form.BackColor = [Drawing.Color]::FromArgb(245,247,250)
$form.AutoScaleMode = 'Dpi'
$headline = New-Object Windows.Forms.Label
$headline.SetBounds(26, 22, 610, 35)
$headline.Font = New-Object Drawing.Font('Microsoft YaHei UI', 17, [Drawing.FontStyle]::Bold)
$headline.Text = '正在为你建立本地连接'
$form.Controls.Add($headline)
$hint = New-Object Windows.Forms.Label
$hint.SetBounds(28,65,610,42)
$hint.Text = "保持此窗口打开，服务退出后会自动补启动。" + [Environment]::NewLine + "关闭窗口后，已启动的服务仍可使用。重启电脑后再次双击即可。"
$form.Controls.Add($hint)
for ($index = 0; $index -lt $services.Count; $index++) {
  $label = New-Object Windows.Forms.Label
  $label.SetBounds(28,120 + 38*$index,610,34)
  $label.AutoEllipsis = $true
  $label.Text = $services[$index].Name + '    等待检查'
  $services[$index].Label = $label
  $form.Controls.Add($label)
}
function New-ConnectionButton([string]$Text, [int]$Left, [int]$Width) {
  $button = New-Object Windows.Forms.Button
  $button.SetBounds($Left,285,$Width,40)
  $button.Text = $Text
  $button.FlatStyle = 'Flat'
  $button.BackColor = [Drawing.Color]::White
  $form.Controls.Add($button)
  return $button
}
$connect = New-ConnectionButton '一键连接并打开' 28 180
$connect.BackColor = [Drawing.Color]::FromArgb(30,65,100)
$connect.ForeColor = [Drawing.Color]::White
$openSite = New-ConnectionButton '打开网站' 220 125
$openCanvas = New-ConnectionButton '打开画布' 357 125
$openOriginal = New-ConnectionButton '打开 4313 画板' 28 180
$openOriginal.Top = 335
$openManga = New-ConnectionButton '打开 4314 画板' 220 180
$openManga.Top = 335
$openOriginal.Enabled = $false
$openManga.Enabled = $false
$openOriginal.Add_Click({ Start-Process $services[2].Base })
$openManga.Add_Click({ Start-Process $services[3].Base })
$logs = New-ConnectionButton '查看日志' 494 135
$openSite.Enabled = $false
$openCanvas.Enabled = $false
$connect.Add_Click({
  $script:autoOpen = $true
  foreach ($service in $services) { $service.RetryAt = [datetime]::MinValue }
  Update-Connections
})
$openSite.Add_Click({ Start-Process $siteUrl })
$openCanvas.Add_Click({ Start-Process $canvasUrl })
$logs.Add_Click({ Start-Process explorer.exe -ArgumentList ('"' + $runtimeDir + '"') })
$script:history = New-Object Windows.Forms.TextBox
$script:history.SetBounds(28,389,601,135)
$script:history.Multiline = $true
$script:history.ReadOnly = $true
$script:history.ScrollBars = 'Vertical'
$script:history.BackColor = [Drawing.Color]::White
$script:history.Anchor = 'Top, Bottom, Left, Right'
$form.Controls.Add($script:history)
$locationLabel = New-Object Windows.Forms.Label
$locationLabel.SetBounds(28,547,605,25)
$locationLabel.Text = '当前独立副本  ' + (Split-Path -Leaf $projectRoot)
$locationLabel.AutoEllipsis = $true
$locationLabel.Anchor = 'Bottom, Left, Right'
$form.Controls.Add($locationLabel)
$timer = New-Object Windows.Forms.Timer
$timer.Interval = 3000
$timer.Add_Tick({ Update-Connections })
$form.Add_Shown({ Update-Connections; $timer.Start() })
$form.Add_FormClosed({ $timer.Stop(); $timer.Dispose() })
Write-ConnectionLog '连接窗口已打开。网站 4412 / 画布 4312、4313、4314'
if ($SelfTest) {
  try {
    for ($attempt = 0; $attempt -lt 20; $attempt++) {
      Update-Connections
      if (@($services | Where-Object { -not $_.Ready }).Count -eq 0) { break }
      Start-Sleep -Milliseconds 400
    }
    $services | ForEach-Object { Write-Output ($_.Name + ': ' + $_.Ready + ' ' + $_.Detail) }
    if (@($services | Where-Object { -not $_.Ready }).Count) { throw '连接自检未通过，请查看日志。' }
    Write-Output ('UI controls: ' + $form.Controls.Count)
  } finally { $form.Dispose(); $timer.Dispose() }
} else {
  try { [Windows.Forms.Application]::Run($form) }
  finally {
    $form.Dispose()
    if ($launcherLock) { $launcherLock.Dispose() }
  }
}
