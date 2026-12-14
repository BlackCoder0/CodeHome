@echo off
chcp 65001 >nul
cd /d "%~dp0"
node "启动全部预览.cjs"
if errorlevel 1 pause
