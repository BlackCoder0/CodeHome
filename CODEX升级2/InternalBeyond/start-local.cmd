@echo off
setlocal
cd /d "%~dp0"
node serve-local.cjs --open
if errorlevel 1 pause
