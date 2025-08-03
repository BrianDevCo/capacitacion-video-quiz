# 🖼️ DEMO VISUAL - SISTEMA DE CAPACITACIÓN

## 📸 CAPTURAS DE PANTALLA SIMULADAS

### 1. Página Principal - Inicio
```
┌─────────────────────────────────────────────────────────────┐
│ 📚 Capacitación Video Quiz                                 │
│ Sistema de capacitación con video y evaluación interactiva │
│                                                             │
│ 🎬 Video de Capacitación                                   │
│ Por favor, ve el video completo para acceder a la prueba   │
│ de evaluación. El botón del quiz aparecerá automáticamente │
│ al finalizar el video.                                     │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │                    VIDEO PLAYER                        │ │
│ │                                                         │ │
│ │  [▶️ Reproducir] [⏸️ Pausar] [⏹️ Detener]            │ │
│ │                                                         │ │
│ │  Progreso: ████████████████████████████████ 75%        │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Tiempo visto: 02:15 / Mínimo requerido: 00:30             │
│ ✅ Tiempo mínimo alcanzado                                 │
└─────────────────────────────────────────────────────────────┘
```

### 2. Video Completado - Botón de Quiz
```
┌─────────────────────────────────────────────────────────────┐
│ ✅ ¡Video Completado!                                      │
│                                                             │
│ Has visto el video completo. Ahora puedes realizar la     │
│ prueba de evaluación.                                      │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │                                                         │ │
│ │  📝 Realizar Prueba de Evaluación                     │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Servidor conectado ●                                       │
└─────────────────────────────────────────────────────────────┘
```

### 3. Formulario de Quiz
```
┌─────────────────────────────────────────────────────────────┐
│ 📝 Prueba de Evaluación                                   │
│                                                             │
│ Por favor, completa la siguiente evaluación basada en el  │
│ video que acabas de ver. Todas las preguntas son          │
│ obligatorias.                                             │
│                                                             │
│ 👤 Información Personal                                    │
│ ┌─────────────────┐ ┌─────────────────┐                   │
│ │ Nombre completo │ │ Email           │                   │
│ │ [Juan Pérez]    │ │ [juan@email.com]│                   │
│ └─────────────────┘ └─────────────────┘                   │
│                                                             │
│ 📋 Preguntas de Evaluación                                │
│                                                             │
│ 1. ¿Cuál es el objetivo principal de esta capacitación?   │
│    ○ Mejorar la productividad del equipo                  │
│    ○ Aprender nuevas tecnologías                          │
│    ● Cumplir con requisitos de compliance                 │
│    ○ Todas las anteriores                                 │
│                                                             │
│ Preguntas respondidas: 3 / 5                              │
│ Progreso: ████████████████████████████████ 60%            │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 📤 Enviar Evaluación                                  │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 4. Confirmación de Envío
```
┌─────────────────────────────────────────────────────────────┐
│ 🎉 ¡Evaluación Completada!                                │
│                                                             │
│ Tus respuestas han sido enviadas exitosamente al          │
│ administrador. Recibirás confirmación por email.          │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🔄 Realizar Nueva Capacitación                        │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ✅ Respuestas enviadas con éxito! El administrador        │
│    recibirá tu evaluación por email.                      │
└─────────────────────────────────────────────────────────────┘
```

## 📊 DIAGRAMAS DE ARQUITECTURA

### Diagrama de Flujo del Sistema
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   USUARIO   │    │   FRONTEND  │    │   BACKEND   │
│             │    │   (React)   │    │  (Node.js)  │
└─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │
       │                   │                   │
       ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ 1. Accede   │───▶│ 2. Carga    │───▶│ 3. API      │
│   a la web  │    │   video     │    │   Health    │
└─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │
       ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ 4. Ve video │───▶│ 5. Detecta  │───▶│ 6. Valida   │
│   completo  │    │   fin video │    │   tiempo    │
└─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │
       ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ 7. Completa │───▶│ 8. Envía    │───▶│ 9. Procesa  │
│   quiz      │    │   respuestas│    │   datos     │
└─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │
       ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│10. Confirma │    │11. Muestra  │    │12. Envía    │
│   envío     │    │   éxito     │    │   email     │
└─────────────┘    └─────────────┘    └─────────────┘
```

### Arquitectura de Componentes
```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                        │
├─────────────────────────────────────────────────────────────┤
│  App.jsx                                                   │
│  ├── VideoPlayer.jsx                                       │
│  │   ├── YouTube iframe                                    │
│  │   ├── Time tracking                                     │
│  │   └── Progress indicators                               │
│  │                                                         │
│  ├── QuizForm.jsx                                          │
│  │   ├── User form                                         │
│  │   ├── Question display                                  │
│  │   ├── Validation                                        │
│  │   └── Submit handler                                    │
│  │                                                         │
│  └── utils/api.js                                          │
│      ├── HTTP requests                                      │
│      ├── Error handling                                     │
│      └── Data formatting                                    │
└─────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (Node.js)                       │
├─────────────────────────────────────────────────────────────┤
│  server.js                                                 │
│  ├── Express server                                        │
│  ├── CORS configuration                                    │
│  ├── Security middleware                                    │
│  └── Error handling                                        │
│                                                             │
│  routes/quiz.js                                            │
│  ├── POST /enviar-respuestas                              │
│  ├── GET /status                                           │
│  └── Data validation                                       │
│                                                             │
│  utils/email.js                                            │
│  ├── SendGrid integration                                  │
│  ├── HTML email template                                   │
│  └── Email formatting                                       │
└─────────────────────────────────────────────────────────────┘
```

## 📧 EJEMPLO DE EMAIL ENVIADO

```
┌─────────────────────────────────────────────────────────────┐
│ 📧 Nuevas respuestas del quiz - Juan Pérez                │
│                                                             │
│ 📋 Nuevas respuestas del quiz de capacitación             │
│                                                             │
│ 👤 Información del participante                            │
│    Nombre: Juan Pérez                                      │
│    Email: juan@email.com                                   │
│    Fecha: 15 de enero de 2024, 10:30                     │
│    Puntuación: 85%                                         │
│                                                             │
│ 📝 Respuestas detalladas                                   │
│ ┌─────────────────┬─────────────────┬─────────┐            │
│ │ Pregunta        │ Respuesta       │ Correcta│            │
│ ├─────────────────┼─────────────────┼─────────┤            │
│ │ 1. Objetivo...  │ Cumplir...      │ ✅     │            │
│ │ 2. Herramienta  │ Visual Studio   │ ✅     │            │
│ │ 3. Errores      │ Try-catch       │ ✅     │            │
│ │ 4. Metodología  │ Agile/Scrum     │ ✅     │            │
│ │ 5. Documentación│ Mantenimiento   │ ❌     │            │
│ └─────────────────┴─────────────────┴─────────┘            │
│                                                             │
│ 📊 Resumen                                                 │
│    Total de preguntas: 5                                   │
│    Respuestas correctas: 4                                 │
│    Puntuación final: 85%                                   │
│                                                             │
│ Este email fue generado automáticamente por el sistema     │
│ de capacitación.                                           │
└─────────────────────────────────────────────────────────────┘
```

## 📱 RESPONSIVE DESIGN

### Desktop (1920x1080)
```
┌─────────────────────────────────────────────────────────────┐
│ 📚 Capacitación Video Quiz                                 │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │                    VIDEO PLAYER                        │ │
│ │                                                         │ │
│ │  [▶️] [⏸️] [⏹️] [🔊] [⚙️] [📺]                    │ │
│ │                                                         │ │
│ │  Progreso: ████████████████████████████████ 75%        │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─────────────────┐ ┌─────────────────┐                   │
│ │ Información     │ │ Progreso        │                   │
│ │ del usuario     │ │ del quiz        │                   │
│ └─────────────────┘ └─────────────────┘                   │
└─────────────────────────────────────────────────────────────┘
```

### Tablet (768x1024)
```
┌─────────────────────────────────────────┐
│ 📚 Capacitación Video Quiz             │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │            VIDEO PLAYER             │ │
│ │                                     │ │
│ │  [▶️] [⏸️] [⏹️] [🔊] [⚙️]        │ │
│ │                                     │ │
│ │  Progreso: ████████████ 75%        │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ Información del usuario             │ │
│ │ Progreso del quiz                  │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

### Mobile (375x667)
```
┌─────────────────────────┐
│ 📚 Capacitación         │
│                         │
│ ┌─────────────────────┐ │
│ │   VIDEO PLAYER      │ │
│ │                     │ │
│ │  [▶️] [⏸️] [⏹️]    │ │
│ │                     │ │
│ │  ████████ 75%       │ │
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Información         │ │
│ │ Progreso            │ │
│ └─────────────────────┘ │
└─────────────────────────┘
```

## 🎨 PALETA DE COLORES

### Colores Principales
- **Azul Primario:** #3B82F6 (Botones principales)
- **Azul Oscuro:** #1D4ED8 (Hover states)
- **Verde Éxito:** #10B981 (Confirmaciones)
- **Rojo Error:** #EF4444 (Errores)
- **Gris Claro:** #F3F4F6 (Fondos)
- **Gris Oscuro:** #374151 (Texto)

### Gradientes
- **Botón Primario:** linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)
- **Fondo:** #F8FAFC (Gris muy claro)

## 📊 MÉTRICAS DE PERFORMANCE

### Tiempos de Carga
- **Primera carga:** < 2 segundos
- **Navegación:** < 500ms
- **Envío de quiz:** < 3 segundos
- **Email delivery:** < 30 segundos

### Compatibilidad
- **Navegadores:** Chrome, Firefox, Safari, Edge
- **Dispositivos:** Desktop, Tablet, Mobile
- **Resoluciones:** 320px - 1920px+
- **Sistemas:** Windows, macOS, Linux, iOS, Android

## 🔧 CONFIGURACIÓN TÉCNICA

### Variables de Entorno
```env
# Frontend
REACT_APP_BACKEND_URL=http://localhost:3001
REACT_APP_VIDEO_URL=https://www.youtube.com/embed/VIDEO_ID
REACT_APP_MIN_VIDEO_TIME=30

# Backend
PORT=3001
SENDGRID_API_KEY=your_api_key
ADMIN_EMAIL=admin@company.com
FRONTEND_URL=http://localhost:3000
```

### Endpoints API
- `GET /api/health` - Estado del servidor
- `GET /api/quiz/status` - Estado del servicio de quiz
- `POST /api/quiz/enviar-respuestas` - Enviar respuestas

### Estructura de Datos
```json
{
  "usuario": {
    "nombre": "Juan Pérez",
    "email": "juan@email.com"
  },
  "respuestas": [
    {
      "pregunta": "¿Cuál es el objetivo?",
      "respuesta": "Cumplir con compliance",
      "correcta": true
    }
  ],
  "puntuacion": 85,
  "fecha": "2024-01-15T10:30:00Z"
}
``` 