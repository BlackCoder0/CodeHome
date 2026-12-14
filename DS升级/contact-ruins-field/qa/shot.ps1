param(
  [Parameter(Mandatory = $true)][string]$Url,
  [Parameter(Mandatory = $true)][string]$Out,
  [int]$Width = 1440,
  [int]$Height = 900,
  [switch]$Dump
)

$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
if (-not (Test-Path $chrome)) { throw "chrome not found" }
$profile = Join-Path $env:TEMP ("dshcr-" + [guid]::NewGuid().ToString('N').Substring(0, 8))
Remove-Item $Out -ErrorAction SilentlyContinue

$common = @(
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
  '--no-default-browser-check', "--user-data-dir=$profile",
  '--force-device-scale-factor=1', "--window-size=$Width,$Height",
  '--virtual-time-budget=5000'
)

if ($Dump) {
  $args = $common + @('--dump-dom', $Url)
  $p = Start-Process -FilePath $chrome -ArgumentList $args -PassThru -WindowStyle Hidden -RedirectStandardOutput $Out
} else {
  $args = $common + @("--screenshot=$Out", $Url)
  $p = Start-Process -FilePath $chrome -ArgumentList $args -PassThru -WindowStyle Hidden
}

$deadline = (Get-Date).AddSeconds(45)
while ((Get-Date) -lt $deadline -and -not (Test-Path $Out)) { Start-Sleep -Milliseconds 250 }
Start-Sleep -Milliseconds 300
if (-not $p.HasExited) { Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue }

if (Test-Path $Out) {
  $len = (Get-Item $Out).Length
  "$([System.IO.Path]::GetFileName($Out)) ok ($len bytes)"
} else {
  "FAILED $Out"
}
