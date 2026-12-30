@echo off
title Vayron: How Our Money Flows
cd /d "%~dp0"

rem Already running? Then only open the browser.
"%SystemRoot%\System32\curl.exe" -s -m 5 http://localhost:5190/ 2>nul | "%SystemRoot%\System32\find.exe" "How Our Money Flows" >nul
if not errorlevel 1 (
  echo It is already running. Opening your browser.
  start "" http://localhost:5190/
  exit /b 0
)

where node >nul 2>nul
if errorlevel 1 (
  echo One free program is missing: Node.js.
  echo 1. Open https://nodejs.org and download the LTS version.
  echo 2. Install it with the normal choices.
  echo 3. Double-click this file again.
  pause
  exit /b 1
)

if not exist "node_modules\vite\package.json" (
  echo First time on this computer: getting what is needed. This needs the internet.
  call npm install || (
    echo.
    echo It could not be installed. Check your internet and double-click this file again.
    pause
    exit /b 1
  )
)

echo Starting. Your browser will open by itself.
echo Keep this window open while you use it. Close it when you finish.
call npm run dev
echo.
echo It has stopped. If it never opened, another program may be using address 5190. Close it and try again.
pause
