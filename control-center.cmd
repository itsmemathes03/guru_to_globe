@echo off
setlocal EnableDelayedExpansion

:: ============================================================
::  Guru To Globe — Project Control Center
::  Single-command terminal-based XAMPP-style control panel
::  Run: control-center.cmd
:: ============================================================

set "PROJECT_ROOT=%~dp0"
set "FRONTEND_DIR=%PROJECT_ROOT%frontend"
set "BACKEND_DIR=%PROJECT_ROOT%backend"

:: ---- detect which port is occupied and return result in __PORT_PID__ ----
:check_port
set "port=%~1"
set __PORT_PID__=
for /f "tokens=5" %%a in ('netstat -ano -p tcp 2^>nul ^| findstr ":%~1 " ^| findstr LISTENING') do (
    if not defined __PORT_PID__ set "__PORT_PID__=%%a"
)
if not defined __PORT_PID__ (exit /b 1) else (exit /b 0)

:: ---- status line builder ----
:statline
set "label=%~1"
set "port=%~2"
call :check_port %port%
if errorlevel 1 (
    echo   %label% ..... STOPPED
) else (
    set "pid=!__PORT_PID__!"
    if "!pid!"=="" (echo   %label% ..... STOPPED) else (echo   %label% ..... RUNNING  [PID !pid!])
)
goto :eof

:: ---- docker check ----
:check_docker
docker info >nul 2>&1
if errorlevel 1 (
    echo   Docker: NOT available
    exit /b 1
)
echo   Docker: available
exit /b 0

:: ---- display all statuses ----
:show_status
cls
echo  =========================================================================
echo                     GURU TO GLOBE -- Project Status
echo  =========================================================================
echo.
call :statline "MySQL         " "3306"
call :statline "Redis         " "6379"
call :statline "PHP Backend   " "8080"
call :statline "Frontend      " "5173"
echo.
call :check_docker
echo.
goto :main_menu

:: ---- docker start ----
:docker_start
call :check_docker >nul 2>&1
if errorlevel 1 (
    echo   Cannot start Docker -- Docker Desktop is not running.
    echo   Install: https://www.docker.com/products/docker-desktop/
    goto :eof
)
echo   Starting MySQL + Redis via Docker...
docker-compose up -d mysql redis 2>nul
if not errorlevel 1 (
    echo   Waiting for MySQL (up to 30 sec)...
    for /L %%i in (1,1,30) do (
        docker exec guru-mysql mysqladmin ping -h localhost --silent 2>nul
        if not errorlevel 1 (
            echo   MySQL + Redis started successfully.
            goto :eof
        )
        timeout /t 1 /nobreak >nul
    )
    echo   MySQL may still be initializing -- check 'docker ps'.
) else (
    echo   Failed to start Docker services.
)
goto :eof

:: ---- docker stop ----
:docker_stop
docker-compose stop mysql redis 2>nul
echo   MySQL + Redis stopped.
goto :eof

:: ---- php backend start ----
:backend_start
call :check_port 8080 >nul
if not errorlevel 1 (echo   PHP Backend already running on :8080 & goto :eof)
echo   Starting PHP Backend on http://localhost:8080 ...
cd /d "%BACKEND_DIR%"
start /b "" cmd /c "php -S localhost:8080 -t public" >nul 2>&1
timeout /t 3 /nobreak >nul
call :check_port 8080 >nul
if not errorlevel 1 (echo   PHP Backend started.) else (echo   Failed -- is PHP installed?)
goto :eof

:: ---- php backend stop ----
:backend_stop
for /f "tokens=5" %%a in ('netstat -ano -p tcp ^| findstr :8080 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>&1
)
echo   PHP Backend stopped.
goto :eof

:: ---- frontend start ----
:frontend_start
call :check_port 5173 >nul
if not errorlevel 1 (echo   Frontend already running on :5173 & goto :eof)
echo   Starting Frontend on http://localhost:5173 ...
cd /d "%FRONTEND_DIR%"
start /b "" cmd /c "npm run dev" >nul 2>&1
timeout /t 5 /nobreak >nul
call :check_port 5173 >nul
if not errorlevel 1 (echo   Frontend started.) else (echo   Failed -- is npm installed? Run 'npm install' in frontend/)
goto :eof

:: ---- frontend stop ----
:frontend_stop
for /f "tokens=5" %%a in ('netstat -ano -p tcp ^| findstr :5173 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>&1
)
echo   Frontend stopped.
goto :eof

:: ---- migrate ----
:backend_migrate
echo   Running migrations...
cd /d "%BACKEND_DIR%"
php bin\migrate.php
goto :eof

:: ---- seed ----
:backend_seed
echo   Seeding database...
cd /d "%BACKEND_DIR%"
php bin\seed.php
goto :eof

:: ---- open browser ----
:open_browser
start http://localhost:5173
goto :eof

:: ---- stop all ----
:stop_all
echo.
echo   Stopping all services...
call :frontend_stop
call :backend_stop
call :docker_stop
echo   All services stopped.
goto :eof

:: ---- start all ----
:start_all
echo.
echo   Starting all services...
call :docker_start
call :backend_start
call :frontend_start
echo.
echo   All services started -- http://localhost:5173
goto :eof

:: ---- restart all ----
:restart_all
call :stop_all
timeout /t 1 /nobreak >nul
echo.
call :start_all
goto :eof

:: =============================================================
:: MAIN MENU
:: =============================================================
:main_menu
cls
echo  =========================================================================
echo               GURU TO GLOBE -- Project Control Center
echo  =========================================================================
echo.

call :check_port 3306 >nul && (set _mysql=RUNNING) || (set _mysql=STOPPED)
call :check_port 6379 >nul && (set _redis=RUNNING) || (set _redis=STOPPED)
call :check_port 8080 >nul && (set _back= RUNNING) || (set _back=STOPPED)
call :check_port 5173 >nul && (set _front=RUNNING) || (set _front=STOPPED)

echo   MySQL ......... !_mysql!
echo   Redis ......... !_redis!
echo   PHP Backend ... !_back!
echo   Frontend ...... !_front!
echo.
echo  -------------------------------------------------------------------------
echo.
echo   START / STOP            DOCKER
echo   [1] Start All           [4] Start MySQL + Redis
echo   [2] Stop All            [5] Stop MySQL + Redis
echo   [3] Restart All
echo.
echo   PHP BACKEND             FRONTEND
echo   [6] Start / [7] Stop    [a] Start / [b] Stop
echo   [8] Run Migrations
echo   [9] Seed Database
echo.
echo   [s] Refresh Status      [o] Open Browser      [x] Exit
echo.
set /p choice="  Select: "

if "!choice!"=="1" (call :start_all & pause & goto :main_menu)
if "!choice!"=="2" (call :stop_all & pause & goto :main_menu)
if "!choice!"=="3" (call :restart_all & pause & goto :main_menu)
if "!choice!"=="4" (call :docker_start & pause & goto :main_menu)
if "!choice!"=="5" (call :docker_stop & pause & goto :main_menu)
if "!choice!"=="6" (call :backend_start & pause & goto :main_menu)
if "!choice!"=="7" (call :backend_stop & pause & goto :main_menu)
if "!choice!"=="8" (call :backend_migrate & pause & goto :main_menu)
if "!choice!"=="9" (call :backend_seed & pause & goto :main_menu)
if /i "!choice!"=="a" (call :frontend_start & pause & goto :main_menu)
if /i "!choice!"=="b" (call :frontend_stop & pause & goto :main_menu)
if /i "!choice!"=="s" (goto :show_status)
if /i "!choice!"=="o" (call :open_browser & goto :main_menu)
if /i "!choice!"=="x" (cls & echo Goodbye. & exit /b 0)

goto :main_menu