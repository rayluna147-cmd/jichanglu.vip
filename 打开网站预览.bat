@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==========================================
echo   机场录 (jichanglu.vip) 本地预览服务器
echo   正在启动 http://localhost:4173 ...
echo ==========================================
start "" http://localhost:4173/
npx serve build/client -l 4173
pause
