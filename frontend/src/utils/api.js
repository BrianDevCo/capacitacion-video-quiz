import axios from 'axios';

// Configuración base de axios
const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    
    // Manejar errores específicos
    if (error.response) {
      // Error del servidor (4xx, 5xx)
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          console.error('Error de validación:', data.message);
          break;
        case 429:
          console.error('Demasiadas solicitudes. Intenta de nuevo más tarde.');
          break;
        case 500:
          console.error('Error interno del servidor');
          break;
        default:
          console.error(`Error ${status}:`, data.message);
      }
    } else if (error.request) {
      // Error de red (sin respuesta del servidor)
      console.error('Error de conexión. Verifica tu conexión a internet.');
    } else {
      // Otros errores
      console.error('Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

/**
 * Envía las respuestas del quiz al backend
 * @param {Object} quizData - Datos del quiz incluyendo usuario y respuestas
 * @returns {Promise<Object>} - Respuesta del servidor
 */
export const enviarRespuestasQuiz = async (quizData) => {
  try {
    const response = await api.post('/api/quiz/enviar-respuestas', quizData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Verifica el estado del servicio de quiz
 * @returns {Promise<Object>} - Estado del servicio
 */
export const verificarEstadoQuiz = async () => {
  try {
    const response = await api.get('/api/quiz/status');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Verifica el estado general del servidor
 * @returns {Promise<Object>} - Estado del servidor
 */
export const verificarEstadoServidor = async () => {
  try {
    const response = await api.get('/api/health');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Valida que el backend esté disponible antes de enviar datos
 * @returns {Promise<boolean>} - true si el servidor está disponible
 */
export const validarConexionBackend = async () => {
  try {
    await verificarEstadoServidor();
    return true;
  } catch (error) {
    console.error('Backend no disponible:', error);
    return false;
  }
};

export default api; 