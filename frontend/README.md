# Frontend - Sistema de Capacitación

## 📋 Descripción

Aplicación React para el sistema de capacitación con video y quiz. Permite ver un video de capacitación y, tras su finalización, realizar una prueba de evaluación que se envía por email al administrador.

## 🏗️ Arquitectura

```
frontend/
├── public/
│   └── index.html          # HTML principal
├── src/
│   ├── components/
│   │   ├── App.jsx         # Componente principal
│   │   ├── VideoPlayer.jsx # Reproductor de video
│   │   └── QuizForm.jsx    # Formulario de quiz
│   ├── utils/
│   │   └── api.js          # Funciones de API
│   ├── styles/
│   │   └── index.css       # Estilos globales
│   └── index.js           # Punto de entrada
├── package.json            # Dependencias y scripts
├── env.example            # Variables de entorno
└── README.md             # Este archivo
```

## 🚀 Instalación y Configuración

### 1. Instalar Dependencias

```bash
cd frontend
npm install
```

### 2. Configurar Variables de Entorno

```bash
cp env.example .env
```

Editar `.env` con tus valores:

```env
REACT_APP_BACKEND_URL=http://localhost:3001
REACT_APP_VIDEO_URL=https://www.youtube.com/embed/TU_VIDEO_ID
REACT_APP_MIN_VIDEO_TIME=30
```

### 3. Iniciar la Aplicación

```bash
npm start
```

La aplicación estará disponible en: http://localhost:3000

## 🎬 Componentes Principales

### App.jsx
Componente principal que maneja el estado global de la aplicación:
- Control del flujo entre video y quiz
- Verificación de conexión con el backend
- Manejo de mensajes de estado

### VideoPlayer.jsx
Reproductor de video con detección de finalización:
- Embebido de YouTube con iframe
- Tracking del tiempo de visualización
- Validación de tiempo mínimo requerido
- Detección automática de finalización

### QuizForm.jsx
Formulario de evaluación con preguntas de ejemplo:
- 5 preguntas de selección múltiple
- Validación de campos requeridos
- Cálculo automático de puntuación
- Envío de respuestas al backend

## 📡 Integración con Backend

### API Functions (utils/api.js)

- `enviarRespuestasQuiz()`: Envía respuestas al backend
- `verificarEstadoQuiz()`: Verifica estado del servicio
- `validarConexionBackend()`: Valida conectividad

### Flujo de Datos

1. **Video**: Usuario ve video completo
2. **Quiz**: Aparece formulario de evaluación
3. **Envío**: Respuestas se envían al backend
4. **Email**: Backend envía email al administrador

## 🎨 Estilos y UI

### Tailwind CSS
- Framework de utilidades para estilos
- Diseño responsive
- Componentes personalizados

### Estilos Personalizados
- Animaciones de transición
- Estados de loading
- Mensajes de error/éxito
- Barras de progreso

## 🔒 Seguridad y Validaciones

### Validaciones del Frontend

- **Email**: Formato válido requerido
- **Nombre**: Campo obligatorio
- **Preguntas**: Todas deben ser respondidas
- **Tiempo mínimo**: Video debe verse completo

### Prevención de Acceso Directo

- Quiz solo aparece tras ver video completo
- Tracking de tiempo de visualización
- Validación de tiempo mínimo requerido

## 📱 Responsive Design

La aplicación es completamente responsive:

- **Desktop**: Layout completo con sidebar
- **Tablet**: Adaptación de columnas
- **Mobile**: Stack vertical optimizado

## 🧪 Testing

### Comandos de Testing

```bash
# Ejecutar tests
npm test

# Tests en modo watch
npm test -- --watch

# Coverage report
npm test -- --coverage
```

### Casos de Prueba

- Reproducción completa del video
- Validación de formulario
- Envío exitoso de respuestas
- Manejo de errores de red

## 🚀 Despliegue

### Vercel (Recomendado)

1. Conectar repositorio a Vercel
2. Configurar variables de entorno:
   - `REACT_APP_BACKEND_URL`
   - `REACT_APP_VIDEO_URL`
3. Deploy automático

### Netlify

1. Conectar repositorio
2. Build command: `npm run build`
3. Publish directory: `build`
4. Configurar variables de entorno

### Variables de Entorno en Producción

```env
REACT_APP_BACKEND_URL=https://tu-backend.render.com
REACT_APP_VIDEO_URL=https://www.youtube.com/embed/TU_VIDEO_ID
REACT_APP_MIN_VIDEO_TIME=30
REACT_APP_APP_NAME=Capacitación Video Quiz
```

## 🔧 Desarrollo

### Comandos Útiles

```bash
# Desarrollo
npm start

# Build de producción
npm run build

# Analizar bundle
npm run build --analyze

# Eject (solo si es necesario)
npm run eject
```

### Estructura de Desarrollo

```
src/
├── components/     # Componentes React
├── utils/         # Utilidades y API
├── styles/        # Estilos globales
└── index.js       # Punto de entrada
```

## 📝 Personalización

### Cambiar Preguntas del Quiz

Editar `QuizForm.jsx`:

```javascript
const preguntas = [
  {
    id: 1,
    pregunta: "Tu pregunta aquí",
    opciones: ["Opción 1", "Opción 2", "Opción 3", "Opción 4"],
    correcta: 0 // Índice de la respuesta correcta
  }
  // ... más preguntas
];
```

### Cambiar Video

Editar `.env`:

```env
REACT_APP_VIDEO_URL=https://www.youtube.com/embed/TU_NUEVO_VIDEO_ID
```

### Personalizar Estilos

Editar `src/styles/index.css` para modificar:
- Colores del tema
- Animaciones
- Componentes personalizados

## 🐛 Debugging

### Console Logs

La aplicación incluye logs detallados:
- Estado del video
- Progreso del quiz
- Errores de API
- Validaciones

### React Developer Tools

Instalar extensión para debugging:
- Inspeccionar estado de componentes
- Verificar props
- Debuggear re-renders

## 📞 Soporte

### Problemas Comunes

1. **Video no carga**: Verificar URL en `.env`
2. **Quiz no aparece**: Verificar tiempo mínimo de video
3. **Error de envío**: Verificar conexión con backend
4. **Estilos no cargan**: Verificar Tailwind CSS

### Logs de Desarrollo

```bash
npm start
```

Los logs incluyen:
- Estado de compilación
- Errores de linting
- Warnings de React
- Errores de red

## 📝 Notas para Desarrolladores

- El proyecto usa Create React App
- Tailwind CSS para estilos
- Axios para requests HTTP
- Componentes funcionales con hooks
- Manejo de estado local y global
- Validaciones client-side y server-side 