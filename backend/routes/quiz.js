const express = require('express');
const router = express.Router();
const { sendQuizEmail } = require('../utils/email');

/**
 * POST /api/quiz/enviar-respuestas
 * Endpoint para recibir y procesar las respuestas del quiz
 * 
 * Body esperado:
 * {
 *   "usuario": {
 *     "nombre": "string",
 *     "email": "string"
 *   },
 *   "respuestas": [
 *     {
 *       "pregunta": "string",
 *       "respuesta": "string",
 *       "correcta": boolean
 *     }
 *   ],
 *   "puntuacion": number,
 *   "fecha": "ISO string"
 * }
 */
router.post('/enviar-respuestas', async (req, res) => {
  try {
    const { usuario, respuestas, puntuacion, fecha } = req.body;

    // Validación de datos de entrada
    if (!usuario || !respuestas || !Array.isArray(respuestas)) {
      return res.status(400).json({
        success: false,
        message: 'Datos de entrada inválidos. Se requieren usuario y respuestas.'
      });
    }

    // Validar estructura del usuario
    if (!usuario.nombre || !usuario.email) {
      return res.status(400).json({
        success: false,
        message: 'Se requiere nombre y email del usuario.'
      });
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(usuario.email)) {
      return res.status(400).json({
        success: false,
        message: 'Formato de email inválido.'
      });
    }

    // Validar que haya respuestas
    if (respuestas.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Debe haber al menos una respuesta.'
      });
    }

    // Validar estructura de cada respuesta
    for (let i = 0; i < respuestas.length; i++) {
      const respuesta = respuestas[i];
      if (!respuesta.pregunta || !respuesta.respuesta) {
        return res.status(400).json({
          success: false,
          message: `Respuesta ${i + 1} incompleta. Se requiere pregunta y respuesta.`
        });
      }
    }

    // Sanitizar datos antes de procesar
    const datosSanitizados = {
      usuario: {
        nombre: usuario.nombre.trim().substring(0, 100), // Limitar longitud
        email: usuario.email.trim().toLowerCase()
      },
      respuestas: respuestas.map(resp => ({
        pregunta: resp.pregunta.trim().substring(0, 500),
        respuesta: resp.respuesta.trim().substring(0, 1000),
        correcta: Boolean(resp.correcta)
      })),
      puntuacion: Math.max(0, Math.min(100, parseInt(puntuacion) || 0)),
      fecha: fecha || new Date().toISOString(),
      timestamp: new Date().toISOString()
    };

    // Enviar email con las respuestas
    const emailEnviado = await sendQuizEmail(datosSanitizados);

    if (!emailEnviado) {
      return res.status(500).json({
        success: false,
        message: 'Error al enviar el email. Intenta de nuevo más tarde.'
      });
    }

    // Respuesta exitosa
    res.status(200).json({
      success: true,
      message: 'Respuestas enviadas exitosamente',
      data: {
        usuario: datosSanitizados.usuario.nombre,
        puntuacion: datosSanitizados.puntuacion,
        totalPreguntas: datosSanitizados.respuestas.length,
        fecha: datosSanitizados.fecha
      }
    });

  } catch (error) {
    console.error('Error procesando respuestas del quiz:', error);
    
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor al procesar las respuestas.'
    });
  }
});

/**
 * GET /api/quiz/status
 * Endpoint para verificar el estado del servicio de email
 */
router.get('/status', (req, res) => {
  const sendGridKey = process.env.SENDGRID_API_KEY;
  const adminEmail = process.env.ADMIN_EMAIL;
  
  res.json({
    success: true,
    message: 'Servicio de quiz funcionando correctamente',
    config: {
      sendGridConfigured: !!sendGridKey,
      adminEmailConfigured: !!adminEmail,
      timestamp: new Date().toISOString()
    }
  });
});

module.exports = router; 