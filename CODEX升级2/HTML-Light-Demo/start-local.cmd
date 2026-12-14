@echo off
setlocal
cd /d "%~dp0"
node scripts\vinext.mjs dev
if errorlevel 1 pause
