@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found in PATH.
  echo Install Node.js 18 or newer, then run this file again.
  pause
  exit /b 1
)
node serve-local.cjs --open
if errorlevel 1 (
  echo.
  echo Living ASCII Boat Wake could not start. Read the message above, then press any key to close.
  pause
)

