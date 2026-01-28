@echo off
REM Script para ejecutar la aplicación completa

echo.
echo ====================================
echo   Gestion de Pedidos - Startup
echo ====================================
echo.

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js no está instalado
    echo Descárgalo desde: https://nodejs.org/
    exit /b 1
)

REM Iniciar backend
echo Iniciando backend en puerto 5000...
cd backend
start cmd /k "npm run dev"

REM Esperar un poco para que el backend inicie
timeout /t 3 /nobreak

REM Iniciar frontend
echo Iniciando frontend en puerto 5173...
cd ../frontend
start cmd /k "npm run dev"

echo.
echo ====================================
echo   Servidores iniciados!
echo ====================================
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Abre http://localhost:5173 en tu navegador
echo.
