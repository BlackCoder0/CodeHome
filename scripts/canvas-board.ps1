param([string]$ProjectRoot, [string]$Version)
$library = Join-Path $ProjectRoot 'prototypes'
if (-not $Version) {
  $selection = Join-Path $library 'active-board.txt'
  if (Test-Path -LiteralPath $selection) { $Version = ([IO.File]::ReadAllText($selection)).Trim() }
}
if (-not $Version) { return $library }
if ($Version -notmatch '^[A-Za-z0-9_-]+$') { throw 'Invalid Canvas version directory.' }
$board = Join-Path $library $Version
if (-not (Test-Path -LiteralPath $board -PathType Container)) { throw ('Canvas version missing: ' + $Version) }
return $board
