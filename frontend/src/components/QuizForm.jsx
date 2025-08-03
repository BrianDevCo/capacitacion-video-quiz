import React, { useState } from 'react';
import { enviarRespuestasQuiz } from '../utils/api';

/**
 * Componente del formulario de quiz con preguntas de ejemplo
 * Incluye validación y envío de respuestas al backend
 */
function QuizForm({ onQuizEnviado, onQuizError, backendDisponible }) {
  // Estados del formulario
  const [usuario, setUsuario] = useState({
    nombre: '',
    email: ''
  });
  const [respuestas, setRespuestas] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [errores, setErrores] = useState({});

  // Preguntas del quiz (ejemplo - pueden ser personalizadas)
  const preguntas = [
    {
      id: 1,
      pregunta: "¿Cuál es el objetivo principal de esta capacitación?",
      opciones: [
        "Mejorar la productividad del equipo",
        "Aprender nuevas tecnologías",
        "Cumplir con requisitos de compliance",
        "Todas las anteriores"
      ],
      correcta: 3 // Índice de la respuesta correcta (0-based)
    },
    {
      id: 2,
      pregunta: "¿Qué herramienta se mencionó como fundamental para el desarrollo?",
      opciones: [
        "Visual Studio Code",
        "Sublime Text",
        "Notepad++",
        "Atom"
      ],
      correcta: 0
    },
    {
      id: 3,
      pregunta: "¿Cuál es la mejor práctica para el manejo de errores?",
      opciones: [
        "Ignorar los errores menores",
        "Usar try-catch en operaciones críticas",
        "Mostrar todos los errores al usuario",
        "No manejar errores para optimizar performance"
      ],
      correcta: 1
    },
    {
      id: 4,
      pregunta: "¿Qué metodología se recomienda para el desarrollo de software?",
      opciones: [
        "Cascada tradicional",
        "Agile/Scrum",
        "Desarrollo en silos",
        "Sin metodología específica"
      ],
      correcta: 1
    },
    {
      id: 5,
      pregunta: "¿Cuál es el beneficio principal de la documentación del código?",
      opciones: [
        "Aumentar la complejidad del código",
        "Facilitar el mantenimiento y colaboración",
        "Hacer el código más lento",
        "Ningún beneficio real"
      ],
      correcta: 1
    }
  ];

  /**
   * Maneja cambios en los campos del usuario
   */
  const handleUsuarioChange = (campo, valor) => {
    setUsuario(prev => ({
      ...prev,
      [campo]: valor
    }));
    
    // Limpiar error del campo si existe
    if (errores[campo]) {
      setErrores(prev => ({
        ...prev,
        [campo]: ''
      }));
    }
  };

  /**
   * Maneja la selección de respuestas
   */
  const handleRespuestaChange = (preguntaId, opcionIndex) => {
    setRespuestas(prev => ({
      ...prev,
      [preguntaId]: opcionIndex
    }));
  };

  /**
   * Valida que todos los campos estén completos
   */
  const validarFormulario = () => {
    const nuevosErrores = {};

    // Validar nombre
    if (!usuario.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es requerido';
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!usuario.email.trim()) {
      nuevosErrores.email = 'El email es requerido';
    } else if (!emailRegex.test(usuario.email)) {
      nuevosErrores.email = 'Formato de email inválido';
    }

    // Validar que todas las preguntas estén respondidas
    preguntas.forEach(pregunta => {
      if (respuestas[pregunta.id] === undefined) {
        nuevosErrores[`pregunta_${pregunta.id}`] = 'Debes responder esta pregunta';
      }
    });

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  /**
   * Calcula la puntuación basada en las respuestas correctas
   */
  const calcularPuntuacion = () => {
    let correctas = 0;
    preguntas.forEach(pregunta => {
      if (respuestas[pregunta.id] === pregunta.correcta) {
        correctas++;
      }
    });
    return Math.round((correctas / preguntas.length) * 100);
  };

  /**
   * Prepara los datos para enviar al backend
   */
  const prepararDatosQuiz = () => {
    const respuestasFormateadas = preguntas.map(pregunta => ({
      pregunta: pregunta.pregunta,
      respuesta: pregunta.opciones[respuestas[pregunta.id]],
      correcta: respuestas[pregunta.id] === pregunta.correcta
    }));

    return {
      usuario: {
        nombre: usuario.nombre.trim(),
        email: usuario.email.trim().toLowerCase()
      },
      respuestas: respuestasFormateadas,
      puntuacion: calcularPuntuacion(),
      fecha: new Date().toISOString()
    };
  };

  /**
   * Maneja el envío del formulario
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!backendDisponible) {
      onQuizError(new Error('No se puede conectar con el servidor'));
      return;
    }

    if (!validarFormulario()) {
      return;
    }

    setEnviando(true);

    try {
      const datosQuiz = prepararDatosQuiz();
      console.log('📤 Enviando datos del quiz:', datosQuiz);
      
      const respuesta = await enviarRespuestasQuiz(datosQuiz);
      
      console.log('✅ Quiz enviado exitosamente:', respuesta);
      onQuizEnviado();
      
    } catch (error) {
      console.error('❌ Error enviando quiz:', error);
      onQuizError(error);
    } finally {
      setEnviando(false);
    }
  };

  /**
   * Verifica si el formulario está completo
   */
  const formularioCompleto = () => {
    return usuario.nombre.trim() && 
           usuario.email.trim() && 
           Object.keys(respuestas).length === preguntas.length;
  };

  return (
    <div className="quiz-container">
      <div className="p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          📝 Prueba de Evaluación
        </h2>
        
        <p className="text-gray-600 mb-6">
          Por favor, completa la siguiente evaluación basada en el video que acabas de ver.
          Todas las preguntas son obligatorias.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Información del usuario */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              👤 Información Personal
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  value={usuario.nombre}
                  onChange={(e) => handleUsuarioChange('nombre', e.target.value)}
                  className={`form-input ${errores.nombre ? 'error' : ''}`}
                  placeholder="Tu nombre completo"
                />
                {errores.nombre && (
                  <p className="text-red-600 text-sm mt-1">{errores.nombre}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  value={usuario.email}
                  onChange={(e) => handleUsuarioChange('email', e.target.value)}
                  className={`form-input ${errores.email ? 'error' : ''}`}
                  placeholder="tu@email.com"
                />
                {errores.email && (
                  <p className="text-red-600 text-sm mt-1">{errores.email}</p>
                )}
              </div>
            </div>
          </div>

          {/* Preguntas del quiz */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              📋 Preguntas de Evaluación
            </h3>
            
            {preguntas.map((pregunta, index) => (
              <div key={pregunta.id} className="quiz-question">
                <h4 className="text-lg font-medium text-gray-900 mb-4">
                  {index + 1}. {pregunta.pregunta}
                </h4>
                
                <div className="space-y-3">
                  {pregunta.opciones.map((opcion, opcionIndex) => (
                    <label
                      key={opcionIndex}
                      className={`quiz-option block p-4 rounded-lg cursor-pointer transition-all ${
                        respuestas[pregunta.id] === opcionIndex ? 'selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name={`pregunta_${pregunta.id}`}
                        value={opcionIndex}
                        checked={respuestas[pregunta.id] === opcionIndex}
                        onChange={() => handleRespuestaChange(pregunta.id, opcionIndex)}
                        className="sr-only"
                      />
                      <div className="flex items-center">
                        <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                          respuestas[pregunta.id] === opcionIndex
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        }`}>
                          {respuestas[pregunta.id] === opcionIndex && (
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          )}
                        </div>
                        <span className="text-gray-700">{opcion}</span>
                      </div>
                    </label>
                  ))}
                </div>
                
                {errores[`pregunta_${pregunta.id}`] && (
                  <p className="text-red-600 text-sm mt-2">
                    {errores[`pregunta_${pregunta.id}`]}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Información de progreso */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between items-center text-sm text-gray-600">
              <span>
                Preguntas respondidas: {Object.keys(respuestas).length} / {preguntas.length}
              </span>
              <span>
                Progreso: {Math.round((Object.keys(respuestas).length / preguntas.length) * 100)}%
              </span>
            </div>
            
            <div className="mt-2 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${(Object.keys(respuestas).length / preguntas.length) * 100}%` 
                }}
              ></div>
            </div>
          </div>

          {/* Botón de envío */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={!formularioCompleto() || enviando || !backendDisponible}
              className="btn-primary text-lg px-8 py-4"
            >
              {enviando ? (
                <>
                  <span className="loading mr-2"></span>
                  Enviando respuestas...
                </>
              ) : (
                '📤 Enviar Evaluación'
              )}
            </button>
          </div>

          {/* Mensaje de estado del backend */}
          {!backendDisponible && (
            <div className="message error text-center">
              ⚠️ No se puede conectar con el servidor. 
              Intenta recargar la página o verificar tu conexión a internet.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default QuizForm; 