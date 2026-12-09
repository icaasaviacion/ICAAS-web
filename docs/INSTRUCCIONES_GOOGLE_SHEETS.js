/**
 * Formulario de contacto de vuela-icaas.com → Google Sheets + aviso por correo
 *
 * Instalación (solo la primera vez):
 * 1. Crea una hoja de cálculo con estas columnas en la fila 1:
 *    A1: Fecha · B1: Nombre · C1: Correo · D1: Celular · E1: Curso · F1: Mensaje
 * 2. Menú Extensiones > Apps Script. Borra el código y pega este archivo completo.
 * 3. Implementar > Nueva implementación > Tipo: Aplicación web.
 *    Ejecutar como: "Yo". Quién tiene acceso: "Cualquier persona".
 * 4. Copia la "URL de la aplicación web" y guárdala en GitHub:
 *    repo > Settings > Secrets and variables > Actions > VITE_GOOGLE_SHEETS_URL
 *
 * Actualizar el código (sin cambiar la URL):
 *    Implementar > Administrar implementaciones > lápiz (Editar) >
 *    Versión: "Nueva versión" > Implementar.
 */

// Correo(s) que reciben el aviso de cada registro. Separa varios con coma.
const CORREOS_AVISO = 'icaasaviacion@gmail.com';

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = e.parameter;

    const nombre = data.nombre || '';
    const correo = data.correo || '';
    const celular = data.celular || '';
    const curso = data.curso || '';
    const mensaje = data.mensaje || '';
    const fecha = data.fecha || new Date().toLocaleString('es-MX', { timeZone: 'America/Cancun' });

    sheet.appendRow([fecha, nombre, correo, celular, curso, mensaje]);

    enviarAviso({ fecha, nombre, correo, celular, curso, mensaje });

    return ContentService.createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ result: 'error', error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function enviarAviso(d) {
  // Si falla el correo, el registro en la hoja ya quedó guardado.
  try {
    const tel = String(d.celular).replace(/\D/g, '');
    const wa = tel ? 'https://wa.me/' + (tel.length === 10 ? '52' + tel : tel) : '';
    const fila = (k, v) => '<tr><td style="padding:6px 12px;color:#666">' + k + '</td><td style="padding:6px 12px"><b>' + esc(v) + '</b></td></tr>';

    const html =
      '<h2 style="font-family:Arial">Nuevo registro en vuela-icaas.com</h2>' +
      '<table style="font-family:Arial;font-size:14px;border-collapse:collapse">' +
      fila('Nombre', d.nombre) + fila('Correo', d.correo) + fila('Celular', d.celular) +
      fila('Interés', d.curso) + fila('Mensaje', d.mensaje) + fila('Fecha', d.fecha) +
      '</table>' +
      (wa ? '<p style="font-family:Arial"><a href="' + wa + '">Responder por WhatsApp</a></p>' : '') +
      '<p style="font-family:Arial;color:#999;font-size:12px">Puedes contestar este correo para escribirle directamente.</p>';

    const opciones = {
      to: CORREOS_AVISO,
      subject: 'Nuevo registro: ' + (d.nombre || 'Sin nombre') + (d.curso ? ' – ' + d.curso : ''),
      htmlBody: html,
      name: 'Formulario vuela-icaas.com',
    };
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.correo)) opciones.replyTo = d.correo;

    MailApp.sendEmail(opciones);
  } catch (err) {
    console.error('No se pudo enviar el aviso: ' + err);
  }
}

function esc(v) {
  return String(v || '—').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Ejecuta esta función una vez desde el editor para autorizar el envío de correos
// y recibir un correo de prueba.
function probarAviso() {
  enviarAviso({ fecha: new Date().toLocaleString('es-MX'), nombre: 'Prueba', correo: '', celular: '9980000000', curso: 'Sobrecargo de Aviación', mensaje: 'Correo de prueba' });
}
