@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Please install Node.js 22 LTS from https://nodejs.org
  pause
  exit /b 1
)
if not exist "out\index.html" (
  echo Build files are missing. Run npm install and npm run build first.
  pause
  exit /b 1
)
start "" "http://localhost:3000"
node scripts/preview.mjs
pause
