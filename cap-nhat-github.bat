@echo off
rem ── Cap nhat code len GitHub (dong bo + day) — dung de trigger build APK ──
rem Chay file nay moi khi muon day code moi len va build lai APK.
title Cap nhat GitHub
cd /d "%~dp0"

where git >nul 2>nul || (
  echo [!] Chua cai Git. Tai tai: https://git-scm.com/download/win
  pause & exit /b 1
)

if not exist .git (
  echo [!] Thu muc nay chua ket noi GitHub. Hay chay day-len-github.bat truoc.
  pause & exit /b 1
)

echo === 0/3 Don file khoa cu (neu co) ===
if exist ".git\index.lock" del /f /q ".git\index.lock"
if exist ".git\HEAD.lock" del /f /q ".git\HEAD.lock"
if exist ".git\ORIG_HEAD.lock" del /f /q ".git\ORIG_HEAD.lock"
if exist ".git\refs\heads\main.lock" del /f /q ".git\refs\heads\main.lock"

echo === 1/3 Luu thay doi cuc bo ===
git add -A
git commit -m "Cap nhat game Lay co" 2>nul

echo === 2/3 Dong bo tu GitHub (pull) ===
git pull origin main --no-edit || (
  echo.
  echo [!] Keo ve that bai — co the co xung dot. Mo Git Bash de xu ly thu cong.
  pause & exit /b 1
)

echo === 3/3 Day len GitHub (push) ===
git push origin main || (
  echo.
  echo [!] Day len that bai. Kiem tra dang nhap GitHub roi chay lai file nay.
  pause & exit /b 1
)

echo.
echo ============================================================
echo  Xong! Da day code len GitHub.
echo  Lay APK: vao repo tren GitHub  -^>  tab Actions
echo  -^>  cho lan chay "Build Android APK" xong (~5-8 phut)
echo  -^>  tai "lay-co-debug-apk" o muc Artifacts, giai nen ra app-debug.apk
echo ============================================================
pause
