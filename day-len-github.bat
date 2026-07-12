@echo off
rem ── Day code len GitHub (chay 1 lan dau, sau nay chi can chay lai de cap nhat) ──
title Day len GitHub
cd /d "%~dp0"

where git >nul 2>nul || (
  echo [!] Chua cai Git. Tai tai: https://git-scm.com/download/win
  pause & exit /b 1
)

if "%~1"=="" (
  set /p REPO="Dan URL repo GitHub (vi du https://github.com/tenban/lay-co.git): "
) else (
  set REPO=%~1
)

if not exist .git (
  git init -b main
  git config user.name "Npc"
  git config user.email "imyournpc@gmail.com"
)
git add -A
git commit -m "Cap nhat game Lay co" 2>nul
git remote remove origin 2>nul
git remote add origin %REPO%
echo Dang day len GitHub (trinh duyet se hoi dang nhap lan dau)...
git push -u origin main
pause
