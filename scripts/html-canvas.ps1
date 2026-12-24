param(
  [ValidateSet('serve', 'feedback', 'url', 'export')]
  [string]$Action = 'serve',
  [int]$Port = 4312,
  [string]$Output,
  [string]$Version
)
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$cli = Join-Path $projectRoot '.local-tools/html-canvas/bin/html-canvas.mjs'
$runtime = Get-ChildItem -LiteralPath (Join-Path $projectRoot '.local-tools') -Directory -Filter 'node-v*-win-x64' |
  Sort-Object Name -Descending | Select-Object -First 1
if (-not $runtime -or -not (Test-Path -LiteralPath $cli)) {
  throw 'Local HTML Canvas / Node runtime missing. See prototypes/README.md for setup.'
}
$nodeExecutable = Join-Path $runtime.FullName 'node.exe'
$nodeMajor = [int]((& $nodeExecutable --version).TrimStart('v').Split('.')[0])
if ($nodeMajor -lt 22) { throw 'HTML Canvas requires Node.js 22 or newer.' }
$board = & (Join-Path $PSScriptRoot 'canvas-board.ps1') -ProjectRoot $projectRoot -Version $Version
Push-Location -LiteralPath $projectRoot
try {
  switch ($Action) {
    'serve' { & $nodeExecutable $cli $board --reuse --no-open --port $Port }
    'feedback' { & $nodeExecutable $cli feedback $board }
    'url' { & $nodeExecutable $cli url $board }
    'export' {
      if (-not $Output) { throw 'Specify a new HTML filename with -Output.' }
      & $nodeExecutable $cli export $board --out $Output
    }
  }
  if ($LASTEXITCODE -ne 0) { throw "HTML Canvas exited with code $LASTEXITCODE" }
} finally {
  Pop-Location
}
