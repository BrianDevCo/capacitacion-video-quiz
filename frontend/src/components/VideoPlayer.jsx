import React, { useState, useEffect, useRef } from 'react';

/**
 * Componente reproductor de video con detección de finalización
 * Utiliza iframe para YouTube y detecta cuando el video ha terminado
 */
function VideoPlayer({ onVideoCompletado, backendDisponible }) {
  const [videoIniciado, setVideoIniciado] = useState(false);
  const [tiempoVisto, setTiempoVisto] = useState(0);
  const [duracionVideo, setDuracionVideo] = useState(0);
  const [videoCompletado, setVideoCompletado] = useState(false);
  const [mostrarOverlay, setMostrarOverlay] = useState(true);
  
  const videoRef = useRef(null);
  const intervalRef = useRef(null);
  
  // URL del video desde variables de entorno
  const videoUrl = process.env.REACT_APP_VIDEO_URL || 'https://www.youtube.com/embed/dQw4w9WgXcQ';
  
  // Tiempo mínimo que debe verse el video (en segundos)
  const tiempoMinimo = parseInt(process.env.REACT_APP_MIN_VIDEO_TIME) || 30;

  /**
   * Extrae el ID del video de YouTube de la URL
   */
  const getVideoId = (url) => {
    const match = url.match(/embed\/([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  };

  const videoId = getVideoId(videoUrl);

  /**
   * Maneja el evento cuando el video se inicia
   */
  const handleVideoStart = () => {
    console.log('🎬 Video iniciado');
    setVideoIniciado(true);
    setMostrarOverlay(false);
    
    // Iniciar el tracking del tiempo
    startTimeTracking();
  };

  /**
   * Maneja el evento cuando el video termina
   */
  const handleVideoEnd = () => {
    console.log('🏁 Video terminado');
    stopTimeTracking();
    setVideoCompletado(true);
    
    // Verificar que se haya visto el tiempo mínimo
    if (tiempoVisto >= tiempoMinimo) {
      onVideoCompletado();
    } else {
      console.log(`⚠️ Video visto por ${tiempoVisto}s, mínimo requerido: ${tiempoMinimo}s`);
    }
  };

  /**
   * Maneja el evento cuando el video se pausa
   */
  const handleVideoPause = () => {
    console.log('⏸️ Video pausado');
    stopTimeTracking();
  };

  /**
   * Maneja el evento cuando el video se reanuda
   */
  const handleVideoPlay = () => {
    console.log('▶️ Video reanudado');
    startTimeTracking();
  };

  /**
   * Inicia el tracking del tiempo de visualización
   */
  const startTimeTracking = () => {
    if (intervalRef.current) return;
    
    intervalRef.current = setInterval(() => {
      setTiempoVisto(prev => {
        const nuevoTiempo = prev + 1;
        
        // Si se alcanza el tiempo mínimo y el video ha terminado, completar
        if (nuevoTiempo >= tiempoMinimo && videoCompletado) {
          onVideoCompletado();
        }
        
        return nuevoTiempo;
      });
    }, 1000);
  };

  /**
   * Detiene el tracking del tiempo
   */
  const stopTimeTracking = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  /**
   * Maneja eventos del iframe de YouTube
   */
  const handleIframeMessage = (event) => {
    // Solo procesar mensajes de YouTube
    if (event.origin !== 'https://www.youtube.com') return;
    
    try {
      const data = JSON.parse(event.data);
      
      switch (data.event) {
        case 'onReady':
          console.log('📺 YouTube player listo');
          break;
        case 'onStateChange':
          handleYouTubeStateChange(data.info);
          break;
        case 'onError':
          console.error('❌ Error en YouTube player:', data.info);
          break;
      }
    } catch (error) {
      // Ignorar errores de parsing de mensajes no válidos
    }
  };

  /**
   * Maneja cambios de estado del reproductor de YouTube
   */
  const handleYouTubeStateChange = (state) => {
    switch (state) {
      case 1: // Reproduciendo
        handleVideoPlay();
        break;
      case 2: // Pausado
        handleVideoPause();
        break;
      case 0: // Terminado
        handleVideoEnd();
        break;
    }
  };

  // Configurar listener para mensajes del iframe
  useEffect(() => {
    window.addEventListener('message', handleIframeMessage);
    
    return () => {
      window.removeEventListener('message', handleIframeMessage);
      stopTimeTracking();
    };
  }, []);

  // Limpiar interval al desmontar
  useEffect(() => {
    return () => {
      stopTimeTracking();
    };
  }, []);

  /**
   * Calcula el progreso del video como porcentaje
   */
  const progresoVideo = duracionVideo > 0 ? (tiempoVisto / duracionVideo) * 100 : 0;

  /**
   * Formatea el tiempo en formato MM:SS
   */
  const formatearTiempo = (segundos) => {
    const mins = Math.floor(segundos / 60);
    const secs = segundos % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {/* Contenedor del video */}
      <div className="video-container relative">
        {/* Overlay inicial */}
        {mostrarOverlay && (
          <div className="video-overlay">
            <div className="text-center">
              <div className="text-4xl mb-4">🎬</div>
              <div className="text-xl font-semibold mb-2">
                Video de Capacitación
              </div>
              <div className="text-sm opacity-90">
                Haz clic para comenzar
              </div>
            </div>
          </div>
        )}

        {/* Reproductor de YouTube */}
        <iframe
          ref={videoRef}
          src={`${videoUrl}?enablejsapi=1&origin=${window.location.origin}`}
          title="Video de Capacitación"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={() => {
            console.log('📺 Iframe de YouTube cargado');
            setMostrarOverlay(false);
          }}
        />

        {/* Barra de progreso */}
        {videoIniciado && (
          <div className="video-progress">
            <div 
              className="video-progress-bar"
              style={{ width: `${progresoVideo}%` }}
            ></div>
          </div>
        )}
      </div>

      {/* Información del progreso */}
      {videoIniciado && (
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex justify-between items-center text-sm text-blue-800">
            <span>
              Tiempo visto: {formatearTiempo(tiempoVisto)}
            </span>
            <span>
              Mínimo requerido: {formatearTiempo(tiempoMinimo)}
            </span>
          </div>
          
          {/* Barra de progreso del tiempo mínimo */}
          <div className="mt-2 bg-blue-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${Math.min((tiempoVisto / tiempoMinimo) * 100, 100)}%` 
              }}
            ></div>
          </div>
          
          <div className="text-xs text-blue-600 mt-1">
            {tiempoVisto >= tiempoMinimo ? (
              '✅ Tiempo mínimo alcanzado'
            ) : (
              `${tiempoMinimo - tiempoVisto}s restantes para habilitar el quiz`
            )}
          </div>
        </div>
      )}

      {/* Mensaje de estado del backend */}
      {!backendDisponible && (
        <div className="message error">
          ⚠️ No se puede conectar con el servidor. 
          El quiz no estará disponible hasta que se restablezca la conexión.
        </div>
      )}

      {/* Información adicional */}
      <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-blue-500">ℹ️</span>
          <span className="font-medium">Instrucciones:</span>
        </div>
        <ul className="space-y-1 ml-6">
          <li>• Ve el video completo para acceder al quiz</li>
          <li>• Debes ver al menos {tiempoMinimo} segundos del video</li>
          <li>• El botón del quiz aparecerá automáticamente al finalizar</li>
          <li>• No cierres esta página hasta completar la evaluación</li>
        </ul>
      </div>
    </div>
  );
}

export default VideoPlayer; 