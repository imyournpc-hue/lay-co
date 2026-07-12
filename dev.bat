@echo off
rem ── Lay co: chay che do phat trien (tu reload khi sua code) ──
title Lay co - Dev
cd /d "%~dp0lay-co"

where npm >nul 2>nul || (
  echo [!] Chua cai Node.js. Tai tai: https://nodejs.org
  pause & exit /b 1
)

rem Kiem tra dung file vite.cmd (thu muc node_modules co the la rac)
if not exist "node_modules\.bin\vite.cmd" (
  echo Dang don va cai thu vien, cho chut...
  if exist node_modules rmdir /s /q node_modules
  call npm install --no-audit --no-fund || (pause & exit /b 1)
)

start "" http://localhost:5173
call npm run dev
