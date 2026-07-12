@echo off
rem ── Sua xung dot privacy.html (chay 1 lan) roi day len GitHub ──
rem Giu ban privacy.html o may ban, hoan tat merge, push.
title Sua xung dot Git
cd /d "%~dp0"

if exist ".git\index.lock" del /f /q ".git\index.lock"
if exist ".git\ORIG_HEAD.lock" del /f /q ".git\ORIG_HEAD.lock"
if exist ".git\HEAD.lock" del /f /q ".git\HEAD.lock"

echo === Giu ban privacy.html cuc bo ===
git checkout --ours privacy.html
git add privacy.html
git add -A

echo === Hoan tat merge ===
git commit --no-edit || git commit -m "Merge privacy.html" 2>nul

echo === Day len GitHub ===
git push origin main || (
  echo.
  echo [!] Day len that bai. Kiem tra dang nhap GitHub roi chay lai file nay.
  pause & exit /b 1
)

echo.
echo ============================================================
echo  Xong! Da hop nhat va day len GitHub.
echo  Lay APK: repo tren GitHub -^> tab Actions -^> cho build xong
echo  -^> tai "lay-co-debug-apk" o muc Artifacts.
echo  Nhung lan sau chi can chay: cap-nhat-github.bat
echo ============================================================
pause
