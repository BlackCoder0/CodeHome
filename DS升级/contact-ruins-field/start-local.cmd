@echo off
setlocal
cd /d "%~dp0"
node serve-local.cjs
if errorlevel 1 pause
