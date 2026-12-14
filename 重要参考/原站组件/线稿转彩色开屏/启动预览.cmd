@echo off
chcp 65001 >nul
cd /d "%~dp0"
node "预览服务.cjs" "." 4353 "index.html"
if errorlevel 1 pause
