@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==========================================
echo   正在推送 jichanglu.vip 到 GitHub (main)
echo   推送完成后 Cloudflare Pages 将自动上线
echo ==========================================
git push origin main
echo.
echo 完成！按任意键关闭窗口...
pause >nul
