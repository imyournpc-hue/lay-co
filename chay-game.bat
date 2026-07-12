@echo off
rem ── Lay co: build game + mo cua so Lc Server (1 cham) ──
title Lay co
cd /d "%~dp0lay-co"

where npm >nul 2>nul || (
  echo [!] Chua cai Node.js. Tai tai: https://nodejs.org
  pause & exit /b 1
)

rem Kiem tra du thu vien (vite + socket.io-client)
if not exist "node_modules\.bin\vite.cmd" goto caidat
if not exist "node_modules\socket.io-client" goto caidat
goto dabuild
:caidat
echo Dang don va cai thu vien game...
if exist node_modules rmdir /s /q node_modules
call npm install --no-audit --no-fund || (pause & exit /b 1)
:dabuild

rem Cai thu vien cho server online (lan dau)
if not exist "%~dp0server\node_modules" (
  echo Dang cai thu vien server online...
  pushd "%~dp0server"
  call npm install --no-audit --no-fund || (pause & exit /b 1)
  popd
)

echo Dang build game...
call npm run build || (pause & exit /b 1)

rem Mo cua so Lc Server (PowerShell + WinForms, khong can Python)
echo Mo cua so Lc Server...
start "" powershell -NoProfile -ExecutionPolicy Bypass -STA -WindowStyle Hidden -File "%~dp0lc_server.ps1"
exit /b 0
