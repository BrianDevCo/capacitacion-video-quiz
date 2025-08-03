const sgMail = require('@sendgrid/mail');

// Configurar SendGrid con la API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

/**
 * Envía un email con las respuestas del quiz al administrador
 * @param {Object} datos - Datos del quiz incluyendo usuario, respuestas, puntuación
 * @returns {Promise<boolean>} - true si el email se envió exitosamente
 */
async function sendQuizEmail(datos) {
  try {
    // Verificar que estén configuradas las variables necesarias
    if (!process.env.SENDGRID_API_KEY) {
      console.error('Error: SENDGRID_API_KEY no está configurada');
      return false;
    }

    if (!process.env.ADMIN_EMAIL) {
      console.error('Error: ADMIN_EMAIL no está configurado');
      return false;
    }

    const { usuario, respuestas, puntuacion, fecha } = datos;

    // Crear el contenido HTML del email
    const htmlContent = generateEmailHTML(usuario, respuestas, puntuacion, fecha);
    
    // Crear el contenido de texto plano
    const textContent = generateEmailText(usuario, respuestas, puntuacion, fecha);

    // Configurar el email
    const msg = {
      to: process.env.ADMIN_EMAIL,
      from: {
        email: 'noreply@capacitacion.com',
        name: 'Sistema de Capacitación'
      },
      subject: `📋 Nuevas respuestas del quiz - ${usuario.nombre}`,
      text: textContent,
      html: htmlContent,
      // Configuraciones adicionales para mejor deliverability
      trackingSettings: {
        clickTracking: {
          enable: false,
          enableText: false
        },
        openTracking: {
          enable: false
        }
      }
    };

    // Enviar el email
    const response = await sgMail.send(msg);
    
    console.log('✅ Email enviado exitosamente:', {
      usuario: usuario.nombre,
      email: usuario.email,
      puntuacion,
      timestamp: new Date().toISOString()
    });

    return true;

  } catch (error) {
    console.error('❌ Error enviando email:', error);
    
    // Log específico para errores de SendGrid
    if (error.response) {
      console.error('SendGrid error details:', error.response.body);
    }
    
    return false;
  }
}

/**
 * Genera el contenido HTML del email
 */
function generateEmailHTML(usuario, respuestas, puntuacion, fecha) {
  const fechaFormateada = new Date(fecha).toLocaleString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const respuestasHTML = respuestas.map((resp, index) => `
    <tr style="border-bottom: 1px solid #eee;">
      <td style="padding: 12px; vertical-align: top;">
        <strong>${index + 1}.</strong> ${resp.pregunta}
      </td>
      <td style="padding: 12px; vertical-align: top;">
        ${resp.respuesta}
      </td>
      <td style="padding: 12px; text-align: center;">
        ${resp.correcta ? '✅' : '❌'}
      </td>
    </tr>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Nuevas respuestas del quiz</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px;">
          📋 Nuevas respuestas del quiz de capacitación
        </h2>
        
        <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #2c3e50;">👤 Información del participante</h3>
          <p><strong>Nombre:</strong> ${usuario.nombre}</p>
          <p><strong>Email:</strong> ${usuario.email}</p>
          <p><strong>Fecha:</strong> ${fechaFormateada}</p>
          <p><strong>Puntuación:</strong> ${puntuacion}%</p>
        </div>

        <div style="margin: 20px 0;">
          <h3 style="color: #2c3e50;">📝 Respuestas detalladas</h3>
          <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
            <thead>
              <tr style="background: #3498db; color: white;">
                <th style="padding: 12px; text-align: left;">Pregunta</th>
                <th style="padding: 12px; text-align: left;">Respuesta</th>
                <th style="padding: 12px; text-align: center;">Correcta</th>
              </tr>
            </thead>
            <tbody>
              ${respuestasHTML}
            </tbody>
          </table>
        </div>

        <div style="background: #e8f5e8; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h4 style="margin-top: 0; color: #27ae60;">📊 Resumen</h4>
          <p><strong>Total de preguntas:</strong> ${respuestas.length}</p>
          <p><strong>Respuestas correctas:</strong> ${respuestas.filter(r => r.correcta).length}</p>
          <p><strong>Puntuación final:</strong> ${puntuacion}%</p>
        </div>

        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #7f8c8d;">
          <p>Este email fue generado automáticamente por el sistema de capacitación.</p>
          <p>Timestamp: ${new Date().toISOString()}</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Genera el contenido de texto plano del email
 */
function generateEmailText(usuario, respuestas, puntuacion, fecha) {
  const fechaFormateada = new Date(fecha).toLocaleString('es-ES');
  
  const respuestasTexto = respuestas.map((resp, index) => 
    `${index + 1}. ${resp.pregunta}\n   Respuesta: ${resp.respuesta}\n   Correcta: ${resp.correcta ? 'Sí' : 'No'}\n`
  ).join('\n');

  return `
NUEVAS RESPUESTAS DEL QUIZ DE CAPACITACIÓN

INFORMACIÓN DEL PARTICIPANTE:
- Nombre: ${usuario.nombre}
- Email: ${usuario.email}
- Fecha: ${fechaFormateada}
- Puntuación: ${puntuacion}%

RESPUESTAS DETALLADAS:
${respuestasTexto}

RESUMEN:
- Total de preguntas: ${respuestas.length}
- Respuestas correctas: ${respuestas.filter(r => r.correcta).length}
- Puntuación final: ${puntuacion}%

---
Este email fue generado automáticamente por el sistema de capacitación.
Timestamp: ${new Date().toISOString()}
  `.trim();
}

module.exports = {
  sendQuizEmail
}; 