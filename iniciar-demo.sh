#!/bin/bash

echo ""
echo "========================================"
echo "   🎯 DEMO SISTEMA DE CAPACITACIÓN"
echo "========================================"
echo ""

echo "📋 Selecciona el tipo de demo:"
echo ""
echo "1. Demo Visual (HTML estático)"
echo "2. Demo Funcional Completa"
echo "3. Solo Backend"
echo "4. Solo Frontend"
echo "5. Abrir archivos de documentación"
echo ""

read -p "Ingresa tu opción (1-5): " choice

case $choice in
    1)
        echo ""
        echo "🎬 Iniciando Demo Visual..."
        echo "Abriendo demo-visual.html en el navegador..."
        
        # Detectar el navegador disponible
        if command -v google-chrome &> /dev/null; then
            google-chrome demo-visual.html
        elif command -v firefox &> /dev/null; then
            firefox demo-visual.html
        elif command -v safari &> /dev/null; then
            open -a Safari demo-visual.html
        else
            xdg-open demo-visual.html 2>/dev/null || open demo-visual.html 2>/dev/null
        fi
        
        echo ""
        echo "✅ Demo visual iniciada en el navegador"
        echo "📖 Revisa README_DEMO.md para instrucciones detalladas"
        echo ""
        ;;
        
    2)
        echo ""
        echo "🚀 Iniciando Demo Funcional Completa..."
        echo ""
        
        echo "📦 Instalando dependencias del backend..."
        cd backend
        npm install
        if [ $? -ne 0 ]; then
            echo "❌ Error instalando dependencias del backend"
            exit 1
        fi
        
        echo "📦 Instalando dependencias del frontend..."
        cd ../frontend
        npm install
        if [ $? -ne 0 ]; then
            echo "❌ Error instalando dependencias del frontend"
            exit 1
        fi
        
        echo ""
        echo "🔧 Iniciando servidores..."
        echo ""
        
        echo "🌐 Iniciando Backend (puerto 3001)..."
        cd ../backend
        npm start &
        BACKEND_PID=$!
        
        echo "⏳ Esperando 3 segundos para que el backend inicie..."
        sleep 3
        
        echo "🎨 Iniciando Frontend (puerto 3000)..."
        cd ../frontend
        npm start &
        FRONTEND_PID=$!
        
        echo ""
        echo "✅ Servidores iniciados:"
        echo "   🌐 Backend: http://localhost:3001"
        echo "   🎨 Frontend: http://localhost:3000"
        echo ""
        echo "📖 Revisa README_DEMO.md para instrucciones de uso"
        echo ""
        echo "Presiona Ctrl+C para detener los servidores"
        
        # Esperar a que el usuario presione Ctrl+C
        trap "echo ''; echo '🛑 Deteniendo servidores...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
        wait
        ;;
        
    3)
        echo ""
        echo "🌐 Iniciando solo Backend..."
        cd backend
        npm install
        if [ $? -ne 0 ]; then
            echo "❌ Error instalando dependencias"
            exit 1
        fi
        echo ""
        echo "✅ Backend iniciado en http://localhost:3001"
        echo ""
        npm start
        ;;
        
    4)
        echo ""
        echo "🎨 Iniciando solo Frontend..."
        cd frontend
        npm install
        if [ $? -ne 0 ]; then
            echo "❌ Error instalando dependencias"
            exit 1
        fi
        echo ""
        echo "✅ Frontend iniciado en http://localhost:3000"
        echo ""
        npm start
        ;;
        
    5)
        echo ""
        echo "📚 Abriendo archivos de documentación..."
        echo ""
        
        echo "📄 Abriendo README_DEMO.md..."
        if command -v code &> /dev/null; then
            code README_DEMO.md
        elif command -v nano &> /dev/null; then
            nano README_DEMO.md
        else
            cat README_DEMO.md
        fi
        
        echo "📄 Abriendo GUIA_PRESENTACION_DEMO.md..."
        if command -v code &> /dev/null; then
            code GUIA_PRESENTACION_DEMO.md
        elif command -v nano &> /dev/null; then
            nano GUIA_PRESENTACION_DEMO.md
        else
            cat GUIA_PRESENTACION_DEMO.md
        fi
        
        echo "📄 Abriendo DEMO_VISUAL_CLIENTE.md..."
        if command -v code &> /dev/null; then
            code DEMO_VISUAL_CLIENTE.md
        elif command -v nano &> /dev/null; then
            nano DEMO_VISUAL_CLIENTE.md
        else
            cat DEMO_VISUAL_CLIENTE.md
        fi
        
        echo ""
        echo "✅ Documentación abierta"
        echo ""
        ;;
        
    *)
        echo "Opción inválida. Saliendo..."
        exit 1
        ;;
esac 