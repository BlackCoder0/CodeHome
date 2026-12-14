@echo off
chcp 65001 >nul
cd /d "%~dp0"
node "预览服务.cjs" "原版预览" 4364 "index.html"
if errorlevel 1 pause
