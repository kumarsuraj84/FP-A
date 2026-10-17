@echo off
REM Unattended start for the Windows task "FPNA - start" (SYSTEM, a few minutes after boot). Manual use: start_app.bat.
REM API (uvicorn, port 8081) in the background; the UI (Vite dev server, port 5183) in the FOREGROUND so the task stays alive while it runs.
REM Everything comes from D: : Python and Node in ..\runtime, temp, caches and logs in ..\runtime too. Do not start it while FPNA already runs.
setlocal
set "RT=%~dp0..\runtime"
set "PATH=%RT%\nodejs;%RT%\python312;%PATH%"
set "TEMP=%RT%\temp"
set "TMP=%RT%\temp"
set "npm_config_cache=%RT%\npm-cache"
set "PIP_CACHE_DIR=%RT%\pip-cache"
set "FPA_SOURCE=gold"
if not exist "%RT%\temp" mkdir "%RT%\temp"
if not exist "%RT%\logs" mkdir "%RT%\logs"

REM another copy already listening: stop (exit code 1, so the task can retry later)
netstat -ano | findstr /R /C:"127.0.0.1:5183 .*LISTENING" >nul && (echo FPNA UI already listening on 5183 >> "%RT%\logs\task.log" & exit /b 1)

echo %date% %time% starting FPNA >> "%RT%\logs\task.log"
cd /d "%~dp0backend"
start "FPA API" /min cmd /c ""%RT%\python312\python.exe" -m uvicorn app.creditors_api.main:app --host 127.0.0.1 --port 8081 >> "%RT%\logs\api.log" 2>&1"

cd /d "%~dp0frontend"
call "%RT%\nodejs\npm.cmd" run dev -- --port 5183 --strictPort --host 127.0.0.1 >> "%RT%\logs\ui.log" 2>&1
echo %date% %time% UI stopped with code %errorlevel% >> "%RT%\logs\task.log"
exit /b %errorlevel%
