# Backend - Sistema de Capacitación

## 📋 Descripción

API REST para el sistema de capacitación con video y quiz. Maneja el envío de respuestas del quiz por email al administrador.

## 🏗️ Arquitectura

```
backend/
├── server.js          # Servidor principal con Express
├── routes/
│   └── quiz.js       # Rutas para manejo del quiz
├── utils/
│   └── email.js      # Utilidades para envío de emails
├── package.json       # Dependencias y scripts
├── env.example        # Variables de entorno de ejemplo
└── README.md         # Este archivo
```

## 🚀 Instalación y Configuración

### 1. Instalar Dependencias

```bash
cd backend
npm install
```

### 2. Configurar Variables de Entorno

```bash
cp env.example .env
```

Editar `.env` con tus valores:

```env
PORT=3001
SENDGRID_API_KEY=tu_api_key_de_sendgrid
ADMIN_EMAIL=admin@tuempresa.com
FRONTEND_URL=http://localhost:3000
```

### 3. Configurar SendGrid

1. Crear cuenta en [SendGrid](https://sendgrid.com/)
2. Generar API Key en Settings > API Keys
3. Verificar tu dominio de email (opcional pero recomendado)

### 4. Iniciar el Servidor

```bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
```

## 📡 Endpoints de la API

### Health Check
```
GET /api/health
```
Verifica el estado del servidor.

### Estado del Quiz
```
GET /api/quiz/status
```
Verifica la configuración del servicio de email.

### Enviar Respuestas
```
POST /api/quiz/enviar-respuestas
```

**Body requerido:**
```json
{
  "usuario": {
    "nombre": "Juan Pérez",
    "email": "juan@ejemplo.com"
  },
  "respuestas": [
    {
      "pregunta": "¿Cuál es la capital de España?",
      "respuesta": "Madrid",
      "correcta": true
    }
  ],
  "puntuacion": 85,
  "fecha": "2024-01-15T10:30:00Z"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Respuestas enviadas exitosamente",
  "data": {
    "usuario": "Juan Pérez",
    "puntuacion": 85,
    "totalPreguntas": 1,
    "fecha": "2024-01-15T10:30:00Z"
  }
}
```

## 🔒 Seguridad

### Medidas Implementadas

- **CORS Configurado**: Solo permite el origen del frontend
- **Rate Limiting**: Previene spam y ataques
- **Helmet**: Headers de seguridad
- **Validación de Entrada**: Sanitización de datos
- **Variables de Entorno**: Credenciales protegidas

### Validaciones

- Email con formato válido
- Nombre y email requeridos
- Al menos una respuesta
- Puntuación entre 0-100
- Longitud máxima de campos

## 📧 Configuración de Email

### SendGrid

El sistema usa SendGrid para envío de emails. Configuración:

1. **API Key**: Obtener en SendGrid Dashboard
2. **Email Remitente**: Configurar dominio verificado
3. **Email Destinatario**: Email del administrador

### Formato del Email

Los emails incluyen:
- Información del participante
- Respuestas detalladas
- Puntuación y estadísticas
- Formato HTML y texto plano

## 🐛 Debugging

### Logs del Servidor

```bash
npm run dev
```

Los logs incluyen:
- Requests recibidos
- Errores de validación
- Estado de envío de emails
- Errores de SendGrid

### Verificar Configuración

```bash
curl http://localhost:3001/api/quiz/status
```

### Probar Envío de Email

```bash
curl -X POST http://localhost:3001/api/quiz/enviar-respuestas \
  -H "Content-Type: application/json" \
  -d '{
    "usuario": {
      "nombre": "Test User",
      "email": "test@example.com"
    },
    "respuestas": [
      {
        "pregunta": "Pregunta de prueba",
        "respuesta": "Respuesta de prueba",
        "correcta": true
      }
    ],
    "puntuacion": 100
  }'
```

## 🚀 Despliegue

### Render

1. Conectar repositorio a Render
2. Configurar variables de entorno
3. Build command: `npm install`
4. Start command: `npm start`

### DigitalOcean App Platform

1. Conectar repositorio
2. Configurar variables de entorno
3. Build command: `npm install`
4. Start command: `npm start`

### Variables de Entorno en Producción

```env
PORT=3001
SENDGRID_API_KEY=tu_api_key_produccion
ADMIN_EMAIL=admin@tuempresa.com
FRONTEND_URL=https://tu-frontend.vercel.app
NODE_ENV=production
```

## 📝 Notas para Desarrolladores

- El servidor es stateless (sin base de datos)
- Todas las credenciales van en variables de entorno
- Los emails incluyen formato HTML y texto plano
- Rate limiting configurado para prevenir spam
- Logs detallados para debugging

## 🔧 Comandos Útiles

```bash
# Desarrollo
npm run dev

# Producción
npm start

# Verificar dependencias
npm audit

# Actualizar dependencias
npm update
``` 