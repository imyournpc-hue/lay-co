@echo off
rem ── Lay co: dong goi ban Facebook Instant Games (1 cham) ──
rem Ket qua: file lay-co-instant.zip o thu muc nay, san sang upload len
rem Facebook Developer Console (App Instant Games -> Web Hosting -> Upload).
title Dong goi Instant Games
cd /d "%~dp0lay-co"

where npm >nul 2>nul || (
  echo [!] Chua cai Node.js. Tai tai: https://nodejs.org
  pause & exit /b 1
)

if not exist "node_modules\.bin\vite.cmd" (
  echo Dang cai thu vien...
  call npm install --no-audit --no-fund || (pause & exit /b 1)
)

echo Dang build ban Instant Games...
call npm run build:fbinstant || (pause & exit /b 1)

echo Dang dong goi zip...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$d='dist-fbinstant';" ^
  "if(Test-Path \"$d\index.fbinstant.html\"){Rename-Item -Force \"$d\index.fbinstant.html\" 'index.html'};" ^
  "Copy-Item -Force 'fbapp-config.json' \"$d\fbapp-config.json\";" ^
  "$zip=Join-Path '%~dp0' 'lay-co-instant.zip';" ^
  "if(Test-Path $zip){Remove-Item -Force $zip};" ^
  "Compress-Archive -Path \"$d\*\" -DestinationPath $zip;" ^
  "$mb=[math]::Round((Get-Item $zip).Length/1MB,2);" ^
  "Write-Host \"Xong! Tao: $zip  ($mb MB)\""

echo.
echo ============================================================
echo  Da tao: lay-co-instant.zip  (o thu muc Lc)
echo  Buoc tiep: len developers.facebook.com -> app Instant Games
echo  -> Web Hosting -> Upload Version -> chon file zip nay.
echo  Xem chi tiet trong: huong-dan-instant-games.md
echo ============================================================
pause
exit /b 0
