@echo off
setlocal
cd /d "%~dp0"
node -e "require('node:sqlite')" >nul 2>&1
if errorlevel 1 (
  echo Install Node.js 24 LTS from https://nodejs.org/ and reopen this file.
  pause
  exit /b 1
)
if not exist "node_modules\.bin\next.cmd" (
  call npm.cmd ci
  if errorlevel 1 goto failed
)
call npm.cmd run dev -- --hostname 127.0.0.1
if errorlevel 1 goto failed
exit /b 0

:failed
echo Startup stopped. Check the error above.
pause
exit /b 1
