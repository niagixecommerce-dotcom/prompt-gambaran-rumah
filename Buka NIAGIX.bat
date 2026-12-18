@echo off
title NIAGIX - Studio Lakaran Model AI
cd /d "%~dp0"
echo Menghidupkan pelayan NIAGIX Studio...
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3010"
call npm.cmd run dev
pause
