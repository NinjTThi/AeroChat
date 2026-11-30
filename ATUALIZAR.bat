@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel% equ 0 (
  py -3 atualizar_site.py %*
) else (
  python atualizar_site.py %*
)
echo.
pause
