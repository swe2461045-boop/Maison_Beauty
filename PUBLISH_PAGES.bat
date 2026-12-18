@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Maison Beauty - GitHub Pages build
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or not available in PATH.
  echo Install Node.js LTS or run this project on a computer that has Node.js.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm is not available in PATH.
  pause
  exit /b 1
)
echo [1/2] Installing exact locked dependencies...
call npm.cmd ci --no-audit --no-fund
if errorlevel 1 goto failed
echo.
echo [2/2] Building the GitHub Pages docs folder...
call npm.cmd run build
if errorlevel 1 goto failed
if not exist "docs\index.html" goto noindex
if not exist "docs\assets" goto noassets
if not exist "docs\404.html" goto no404
if not exist "docs\.nojekyll" goto nonojekyll
echo.
echo SUCCESS: docs is ready. Commit and push the docs folder to main.
echo git add .
echo git commit -m "Build GitHub Pages site"
echo git push origin main
pause
exit /b 0
:noindex
echo ERROR: docs\index.html was not generated.
goto failed
:noassets
echo ERROR: docs\assets folder was not generated.
goto failed
:no404
echo ERROR: docs\404.html was not generated.
goto failed
:nonoJekyll
echo ERROR: docs\.nojekyll marker was not generated.
goto failed
:failed
echo Build failed. Read the error above before pushing.
pause
exit /b 1
