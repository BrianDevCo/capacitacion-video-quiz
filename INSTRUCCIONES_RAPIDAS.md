# 🚀 Instrucciones Rápidas - Sistema de Capacitación Video Quiz

## ⚡ Inicio Rápido

### 1. Instalación Automática
```bash
# Dar permisos de ejecución al script
chmod +x install.sh

# Ejecutar instalación automática
./install.sh
```

### 2. Configuración Manual (si no usas el script)

#### Backend
```bash
cd backend
npm install
cp env.example .env
# Editar .env con tus credenciales
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
cp env.example .env
# Editar .env con tu video y backend URL
npm start
```

## ⚙️ Configuración Esencial

### Backend (.env)
```env
PORT=3001
SENDGRID_API_KEY=tu_api_key_de_sendgrid
ADMIN_EMAIL=admin@tuempresa.com
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:3001
REACT_APP_VIDEO_URL=https://www.youtube.com/embed/TU_VIDEO_ID
REACT_APP_MIN_VIDEO_TIME=30
```

## 🎯 Flujo de Uso

1. **Acceder**: http://localhost:3000
2. **Ver video**: Completa el video de capacitación
3. **Realizar quiz**: Responde las preguntas de evaluación
4. **Envío automático**: Las respuestas se envían por email

## 📧 Configuración de SendGrid

1. Crear cuenta en [SendGrid](https://sendgrid.com/)
2. Generar API Key en Settings > API Keys
3. Copiar la API Key al archivo `backend/.env`

## 🎬 Cambiar Video

Editar `frontend/.env`:
```env
REACT_APP_VIDEO_URL=https://www.youtube.com/embed/TU_NUEVO_VIDEO_ID
```

**Nota**: Usa la URL de embed, no la URL normal de YouTube.

## 🔧 Comandos Útiles

```bash
# Desarrollo
Backend:  cd backend && npm run dev
Frontend: cd frontend && npm start

# Producción
Backend:  cd backend && npm start
Frontend: cd frontend && npm run build

# Verificar estado
curl http://localhost:3001/api/health
```

## 🐛 Solución de Problemas

### Video no carga
- Verificar URL en `frontend/.env`
- Asegurar que sea URL de embed de YouTube

### Quiz no aparece
- Verificar que el video se haya visto completo
- Revisar tiempo mínimo configurado

### Error de envío
- Verificar conexión con backend
- Revisar configuración de SendGrid
- Verificar logs del servidor

### Estilos no cargan
```bash
cd frontend
npm install tailwindcss autoprefixer postcss
```

## 📱 URLs de Acceso

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health
- **Quiz Status**: http://localhost:3001/api/quiz/status

## 📚 Documentación Completa

- [README Principal](README.md)
- [Documentación Backend](backend/README.md)
- [Documentación Frontend](frontend/README.md)

## 🚀 Despliegue

### Frontend (Vercel)
1. Conectar repositorio
2. Configurar variables de entorno
3. Deploy automático

### Backend (Render)
1. Conectar repositorio
2. Configurar variables de entorno
3. Build: `npm install`
4. Start: `npm start`

## 📞 Soporte

Para problemas técnicos:
1. Revisar logs del servidor
2. Verificar configuración de variables de entorno
3. Comprobar conectividad entre frontend y backend
4. Revisar documentación específica de cada componente 