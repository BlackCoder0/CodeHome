@echo off
chcp 65001 >nul
cd /d "%~dp0"
node "预览服务.cjs" "." 4362 "InternalBeyond.html"
if errorlevel 1 pause
