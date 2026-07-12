@echo off
rem Mo cua so Lc Server (khong build lai — bam chay-game.bat neu can build)
start "" powershell -NoProfile -ExecutionPolicy Bypass -STA -WindowStyle Hidden -File "%~dp0lc_server.ps1"
