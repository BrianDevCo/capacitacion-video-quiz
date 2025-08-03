#!/bin/bash

echo "🚀 Instalando Sistema de Capacitación Video Quiz"
echo "================================================"

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor, instala Node.js 16 o superior."
    exit 1
fi

# Verificar versión de Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js versión $NODE_VERSION detectada. Se requiere Node.js 16 o superior."
    exit 1
fi

echo "✅ Node.js $(node -v) detectado"

# Instalar dependencias del backend
echo ""
echo "📦 Instalando dependencias del backend..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Error instalando dependencias del backend"
    exit 1
fi
echo "✅ Backend instalado correctamente"

# Configurar variables de entorno del backend
echo ""
echo "⚙️ Configurando variables de entorno del backend..."
if [ ! -f .env ]; then
    cp env.example .env
    echo "📝 Archivo .env creado. Por favor, edita las variables de entorno:"
    echo "   - SENDGRID_API_KEY: Tu API key de SendGrid"
    echo "   - ADMIN_EMAIL: Email del administrador"
    echo "   - FRONTEND_URL: URL del frontend (http://localhost:3000)"
else
    echo "✅ Archivo .env ya existe"
fi

cd ..

# Instalar dependencias del frontend
echo ""
echo "📦 Instalando dependencias del frontend..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Error instalando dependencias del frontend"
    exit 1
fi
echo "✅ Frontend instalado correctamente"

# Configurar variables de entorno del frontend
echo ""
echo "⚙️ Configurando variables de entorno del frontend..."
if [ ! -f .env ]; then
    cp env.example .env
    echo "📝 Archivo .env creado. Por favor, edita las variables de entorno:"
    echo "   - REACT_APP_BACKEND_URL: URL del backend (http://localhost:3001)"
    echo "   - REACT_APP_VIDEO_URL: URL del video de YouTube (embed)"
    echo "   - REACT_APP_MIN_VIDEO_TIME: Tiempo mínimo en segundos (30)"
else
    echo "✅ Archivo .env ya existe"
fi

cd ..

echo ""
echo "🎉 Instalación completada exitosamente!"
echo ""
echo "📋 Próximos pasos:"
echo "1. Configura las variables de entorno en backend/.env y frontend/.env"
echo "2. Inicia el backend: cd backend && npm run dev"
echo "3. Inicia el frontend: cd frontend && npm start"
echo "4. Abre http://localhost:3000 en tu navegador"
echo ""
echo "📚 Documentación:"
echo "- README.md: Documentación principal"
echo "- backend/README.md: Documentación del backend"
echo "- frontend/README.md: Documentación del frontend"
echo ""
echo "🔧 Comandos útiles:"
echo "- Backend: cd backend && npm run dev"
echo "- Frontend: cd frontend && npm start"
echo "- Build frontend: cd frontend && npm run build" 