import { WHATSAPP_NUMERO } from '../config';

// ─────────────────────────────────────────────────────────────
// Envío del formulario de contacto por WhatsApp.
//
// Se usa el enlace oficial "click to chat" de WhatsApp:
//   https://wa.me/<número>?text=<mensaje codificado>
// Abre WhatsApp (app o WhatsApp Web) con el mensaje ya escrito;
// el visitante solo tiene que presionar "Enviar".
// ─────────────────────────────────────────────────────────────

export const hayWhatsApp = WHATSAPP_NUMERO !== '';

// Arma el texto del mensaje con los datos del formulario.
export function construirMensaje(form) {
  return [
    'Hola, les escribo desde su portafolio.',
    '',
    '*Nombre:* ' + form.nombre.trim() + ' ' + form.apellidos.trim(),
    '*Correo:* ' + form.correo.trim(),
    '*Teléfono:* ' + form.telefono,
    '*Proyecto:* ' + form.descripcion.trim(),
  ].join('\n');
}

// Construye el enlace wa.me; encodeURIComponent convierte espacios, tildes y saltos de línea.
export function enlaceWhatsApp(form) {
  return 'https://wa.me/' + WHATSAPP_NUMERO + '?text=' + encodeURIComponent(construirMensaje(form));
}

// Abre WhatsApp en una pestaña nueva. Devuelve false si está en modo demo.
export function abrirWhatsApp(form) {
  if (!hayWhatsApp) return false;
  window.open(enlaceWhatsApp(form), '_blank', 'noopener,noreferrer');
  return true;
}
