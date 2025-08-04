# Capacitación Video Quiz

## 📋 Descripción del Proyecto

Este proyecto web permite presentar un video de capacitación y, tras su visualización completa, mostrar un quiz de preguntas. Las respuestas se envían automáticamente por email al administrador.

### 🎯 Características Principales

- **Reproductor de Video**: Embebido con control de finalización
- **Quiz Interactivo**: Formulario de preguntas que aparece solo tras ver el video completo
- **Envío Automático**: Respuestas enviadas por email al administrador
- **Responsive Design**: Adaptable para móviles y tablets
- **Arquitectura Moderna**: Frontend React + Backend Node.js/Express

## 🏗️ Arquitectura del Proyecto

```
capacitacion-video-quiz/
├── frontend/          # Aplicación React
├── backend/           # API Node.js/Express
└── README.md         # Este archivo
```

### Stack Tecnológico

- **Frontend**: React.js, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Email**: SendGrid
- **Deployment**: Vercel (frontend), Render/DigitalOcean (backend)

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn
- Cuenta en SendGrid para envío de emails

### 1. Clonar e Instalar Dependencias

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd capacitacion-video-quiz

# Instalar dependencias del backend
cd backend
npm install

# Instalar dependencias del frontend
cd ../frontend
npm install
```

### 2. Configurar Variables de Entorno

#### Backend (.env)
```bash
cd backend
cp .env.example .env
```

Editar `backend/.env`:
```env
PORT=3001
SENDGRID_API_KEY=tu_api_key_de_sendgrid
ADMIN_EMAIL=admin@tuempresa.com
FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env)
```bash
cd frontend
cp .env.example .env
```

Editar `frontend/.env`:
```env
REACT_APP_BACKEND_URL=http://localhost:3001
REACT_APP_VIDEO_URL=https://www.youtube.com/embed/TU_VIDEO_ID
```

### 3. Iniciar el Proyecto en Desarrollo

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

El proyecto estará disponible en:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## 🚀 Despliegue en Producción

### Frontend (Vercel)

1. Conectar repositorio a Vercel
2. Configurar variables de entorno en Vercel:
   - `REACT_APP_BACKEND_URL`
   - `REACT_APP_VIDEO_URL`
3. Deploy automático

### Backend (Render/DigitalOcean)

1. Conectar repositorio a Render
2. Configurar variables de entorno:
   - `SENDGRID_API_KEY`
   - `ADMIN_EMAIL`
   - `FRONTEND_URL`
3. Build command: `npm install && npm run build`
4. Start command: `npm start`

## 🧪 Probar el Flujo Completo

1. **Acceder al frontend**: http://localhost:3000
2. **Ver el video completo**: El botón de quiz aparecerá al finalizar
3. **Completar el quiz**: Responder todas las preguntas
4. **Enviar respuestas**: Verificar que llegue el email al administrador

## 🔒 Seguridad y Buenas Prácticas

### Medidas de Seguridad Implementadas

- **Validación de Finalización**: El quiz solo aparece tras ver el video completo
- **Sanitización de Datos**: Validación servidor-side de todas las entradas
- **CORS Configurado**: Solo permite el origen del frontend
- **Variables de Entorno**: Credenciales sensibles protegidas
- **Manejo de Errores**: Respuestas claras y logging

### Prevención de Acceso Directo al Quiz

El sistema utiliza eventos del reproductor de video para detectar cuando el video ha terminado completamente. Solo entonces se habilita el botón del quiz, evitando acceso directo sin ver el contenido.

## 📈 Escalabilidad y Personalización

### Posibles Extensiones Futuras

1. **Múltiples Videos/Cursos**:
   - Base de datos para almacenar videos y quizzes
   - Sistema de rutas dinámicas
   - Panel de administración

2. **Autenticación de Usuarios**:
   - Login/registro de usuarios
   - Seguimiento de progreso individual
   - Certificados de finalización

3. **Analytics y Reportes**:
   - Métricas de visualización
   - Estadísticas de respuestas
   - Dashboard de administrador

4. **Funcionalidades Avanzadas**:
   - Preguntas aleatorias
   - Diferentes tipos de preguntas
   - Sistema de puntuación

## 🛠️ Desarrollo

### Estructura de Archivos Importantes

```
frontend/
├── src/
│   ├── components/
│   │   ├── VideoPlayer.jsx    # Reproductor de video
│   │   ├── QuizForm.jsx       # Formulario de preguntas
│   │   └── App.jsx           # Componente principal
│   ├── utils/
│   │   └── api.js            # Funciones de API
│   └── styles/
│       └── index.css         # Estilos globales

backend/
├── routes/
│   └── quiz.js              # Endpoint de envío de respuestas
├── utils/
│   └── email.js             # Lógica de envío de emails
└── server.js               # Servidor principal
```

### Comandos Útiles

```bash
# Desarrollo
npm run dev          # Backend en modo desarrollo
npm start           # Frontend en modo desarrollo

# Producción
npm run build       # Build del frontend
npm start          # Iniciar backend en producción

# Testing
npm test           # Ejecutar tests (cuando se implementen)
```

## 💰 Costos Operativos

### 📊 Resumen de Costos Mensuales

#### **Escenario 1: Uso Básico (Recomendado para empezar)**
```
SendGrid (100 emails/día): $0/mes
Vercel (Frontend hosting): $0/mes  
Render (Backend hosting): $0/mes
Dominio personalizado: $0/mes (URLs gratuitas)
TOTAL: $0/mes
```

#### **Escenario 2: Uso Moderado (100-1000 usuarios/mes)**
```
SendGrid (1,000 emails/día): $14.95/mes
Vercel (Frontend hosting): $0/mes
Render (Backend hosting): $7/mes
Dominio personalizado: $1/mes
TOTAL: ~$23/mes
```

#### **Escenario 3: Uso Intensivo (1000+ usuarios/mes)**
```
SendGrid (10,000 emails/día): $89.95/mes
Vercel (Frontend hosting): $20/mes
Render (Backend hosting): $25/mes
Dominio personalizado: $1/mes
TOTAL: ~$136/mes
```

### 🎯 Servicios Utilizados

#### **SendGrid (Sistema de Emails)**
- **Plan Gratuito**: 100 emails/día (suficiente para capacitaciones pequeñas)
- **Plan Essentials**: $14.95/mes (50,000 emails)
- **Plan Pro**: $89.95/mes (100,000 emails)

#### **Vercel (Frontend Hosting)**
- **Plan Gratuito**: Ilimitado para proyectos personales
- **Plan Pro**: $20/mes (para proyectos comerciales)

#### **Render (Backend Hosting)**
- **Plan Gratuito**: 750 horas/mes (suficiente para uso normal)
- **Plan Starter**: $7/mes (uso comercial)

### 💡 Recomendaciones de Costos

#### **Para Capacitaciones Pequeñas (1-50 personas/mes)**
- **Costo**: $0/mes
- **Servicios**: Planes gratuitos
- **Funcionalidades**: Completas

#### **Para Capacitaciones Medianas (50-500 personas/mes)**
- **Costo**: ~$23/mes
- **Servicios**: SendGrid Essentials + Render Starter
- **Funcionalidades**: Completas + Dominio personalizado

#### **Para Capacitaciones Grandes (500+ personas/mes)**
- **Costo**: ~$136/mes
- **Servicios**: Todos los planes pagos
- **Funcionalidades**: Completas + Analytics + Soporte

### 🔄 Escalabilidad

El sistema está diseñado para **escalar según el uso**:
- **Empezar gratis**: Sin compromisos
- **Pagar solo si creces**: Escalabilidad automática
- **Sin costos ocultos**: Transparencia total

## 📞 Soporte

Para dudas o problemas:
1. Revisar la documentación de cada carpeta
2. Verificar configuración de variables de entorno
3. Revisar logs del servidor para errores

## 📝 Notas para Desarrolladores

- El proyecto está diseñado para ser stateless (sin base de datos)
- Todas las credenciales sensibles van en variables de entorno
- El código incluye comentarios explicativos para facilitar mantenimiento
- La arquitectura permite fácil escalabilidad futura 