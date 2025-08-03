import React, { useState, useEffect } from 'react';
import VideoPlayer from './VideoPlayer';
import QuizForm from './QuizForm';
import { validarConexionBackend } from '../utils/api';

/**
 * Componente principal de la aplicación
 * Maneja el estado global y la lógica de flujo entre video y quiz
 */
function App() {
  // Estados principales
  const [videoCompletado, setVideoCompletado] = useState(false);
  const [mostrarQuiz, setMostrarQuiz] = useState(false);
  const [quizEnviado, setQuizEnviado] = useState(false);
  const [backendDisponible, setBackendDisponible] = useState(true);
  const [mensaje, setMensaje] = useState('');

  // Verificar conexión con el backend al cargar la aplicación
  useEffect(() => {
    const verificarBackend = async () => {
      const disponible = await validarConexionBackend();
      setBackendDisponible(disponible);
      
      if (!disponible) {
        setMensaje({
          tipo: 'error',
          texto: 'No se puede conectar con el servidor. Verifica tu conexión a internet.'
        });
      }
    };

    verificarBackend();
  }, []);

  /**
   * Maneja el evento cuando el video ha sido completado
   * Esta función se llama desde el componente VideoPlayer
   */
  const handleVideoCompletado = () => {
    console.log('🎬 Video completado - Habilitando quiz');
    setVideoCompletado(true);
    setMensaje({
      tipo: 'success',
      texto: '¡Video completado! Ahora puedes realizar la prueba de evaluación.'
    });
  };

  /**
   * Maneja el envío exitoso del quiz
   * Esta función se llama desde el componente QuizForm
   */
  const handleQuizEnviado = () => {
    console.log('📝 Quiz enviado exitosamente');
    setQuizEnviado(true);
    setMostrarQuiz(false);
    setMensaje({
      tipo: 'success',
      texto: '¡Respuestas enviadas con éxito! El administrador recibirá tu evaluación por email.'
    });
  };

  /**
   * Maneja errores del quiz
   */
  const handleQuizError = (error) => {
    console.error('❌ Error en el quiz:', error);
    setMensaje({
      tipo: 'error',
      texto: error.message || 'Error al enviar las respuestas. Intenta de nuevo.'
    });
  };

  /**
   * Reinicia la aplicación para permitir una nueva sesión
   */
  const reiniciarAplicacion = () => {
    setVideoCompletado(false);
    setMostrarQuiz(false);
    setQuizEnviado(false);
    setMensaje('');
    console.log('🔄 Aplicación reiniciada');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                📚 Capacitación Video Quiz
              </h1>
              <p className="text-gray-600 mt-1">
                Sistema de capacitación con video y evaluación interactiva
              </p>
            </div>
            
            {/* Indicador de estado del backend */}
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                backendDisponible ? 'bg-green-500' : 'bg-red-500'
              }`}></div>
              <span className="text-sm text-gray-500">
                {backendDisponible ? 'Servidor conectado' : 'Servidor desconectado'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mensajes de estado */}
        {mensaje && (
          <div className={`message ${mensaje.tipo} fade-in mb-6`}>
            {mensaje.texto}
          </div>
        )}

        {/* Estado: Video en reproducción */}
        {!videoCompletado && !quizEnviado && (
          <div className="fade-in">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                🎬 Video de Capacitación
              </h2>
              <p className="text-gray-600 mb-6">
                Por favor, ve el video completo para acceder a la prueba de evaluación.
                El botón del quiz aparecerá automáticamente al finalizar el video.
              </p>
              
              <VideoPlayer 
                onVideoCompletado={handleVideoCompletado}
                backendDisponible={backendDisponible}
              />
            </div>
          </div>
        )}

        {/* Estado: Video completado, mostrar botón del quiz */}
        {videoCompletado && !mostrarQuiz && !quizEnviado && (
          <div className="fade-in">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✅</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  ¡Video Completado!
                </h2>
                <p className="text-gray-600">
                  Has visto el video completo. Ahora puedes realizar la prueba de evaluación.
                </p>
              </div>
              
              <button
                onClick={() => setMostrarQuiz(true)}
                className="btn-primary text-lg px-8 py-4"
                disabled={!backendDisponible}
              >
                📝 Realizar Prueba de Evaluación
              </button>
              
              {!backendDisponible && (
                <p className="text-red-600 text-sm mt-2">
                  No se puede conectar con el servidor. Intenta recargar la página.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Estado: Mostrando el quiz */}
        {mostrarQuiz && !quizEnviado && (
          <div className="slide-in">
            <QuizForm
              onQuizEnviado={handleQuizEnviado}
              onQuizError={handleQuizError}
              backendDisponible={backendDisponible}
            />
          </div>
        )}

        {/* Estado: Quiz enviado exitosamente */}
        {quizEnviado && (
          <div className="fade-in">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎉</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  ¡Evaluación Completada!
                </h2>
                <p className="text-gray-600 mb-6">
                  Tus respuestas han sido enviadas exitosamente al administrador.
                  Recibirás confirmación por email.
                </p>
              </div>
              
              <button
                onClick={reiniciarAplicacion}
                className="btn-secondary"
              >
                🔄 Realizar Nueva Capacitación
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-500 text-sm">
            <p>© 2024 Sistema de Capacitación Video Quiz</p>
            <p className="mt-1">
              Desarrollado con React, Node.js y SendGrid
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App; 