@echo off
chcp 65001 >nul
cd /d "%~dp0"
start "" "http://127.0.0.1:4321/"
node "scripts\server.cjs" 4321
if errorlevel 1 pause
