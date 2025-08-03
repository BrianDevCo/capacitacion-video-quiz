@echo off
echo.
echo ========================================
echo    🎯 DEMO SISTEMA DE CAPACITACIÓN
echo ========================================
echo.

echo 📋 Selecciona el tipo de demo:
echo.
echo 1. Demo Visual (HTML estático)
echo 2. Demo Funcional Completa
echo 3. Solo Backend
echo 4. Solo Frontend
echo 5. Abrir archivos de documentación
echo.

set /p choice="Ingresa tu opción (1-5): "

if "%choice%"=="1" goto demo-visual
if "%choice%"=="2" goto demo-completa
if "%choice%"=="3" goto solo-backend
if "%choice%"=="4" goto solo-frontend
if "%choice%"=="5" goto documentacion

echo Opción inválida. Saliendo...
pause
exit

:demo-visual
echo.
echo 🎬 Iniciando Demo Visual...
echo Abriendo demo-visual.html en el navegador...
start demo-visual.html
echo.
echo ✅ Demo visual iniciada en el navegador
echo 📖 Revisa README_DEMO.md para instrucciones detalladas
echo.
pause
exit

:demo-completa
echo.
echo 🚀 Iniciando Demo Funcional Completa...
echo.

echo 📦 Instalando dependencias del backend...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Error instalando dependencias del backend
    pause
    exit
)

echo 📦 Instalando dependencias del frontend...
cd ../frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Error instalando dependencias del frontend
    pause
    exit
)

echo.
echo 🔧 Iniciando servidores...
echo.

echo 🌐 Iniciando Backend (puerto 3001)...
start "Backend" cmd /k "cd backend && npm start"

echo ⏳ Esperando 3 segundos para que el backend inicie...
timeout /t 3 /nobreak >nul

echo 🎨 Iniciando Frontend (puerto 3000)...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo ✅ Servidores iniciados:
echo    🌐 Backend: http://localhost:3001
echo    🎨 Frontend: http://localhost:3000
echo.
echo 📖 Revisa README_DEMO.md para instrucciones de uso
echo.
pause
exit

:solo-backend
echo.
echo 🌐 Iniciando solo Backend...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Error instalando dependencias
    pause
    exit
)
echo.
echo ✅ Backend iniciado en http://localhost:3001
echo.
pause
exit

:solo-frontend
echo.
echo 🎨 Iniciando solo Frontend...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Error instalando dependencias
    pause
    exit
)
echo.
echo ✅ Frontend iniciado en http://localhost:3000
echo.
pause
exit

:documentacion
echo.
echo 📚 Abriendo archivos de documentación...
echo.

echo 📄 Abriendo README_DEMO.md...
start README_DEMO.md

echo 📄 Abriendo GUIA_PRESENTACION_DEMO.md...
start GUIA_PRESENTACION_DEMO.md

echo 📄 Abriendo DEMO_VISUAL_CLIENTE.md...
start DEMO_VISUAL_CLIENTE.md

echo.
echo ✅ Documentación abierta
echo.
pause
exit 