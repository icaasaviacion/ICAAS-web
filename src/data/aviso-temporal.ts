/**
 * Aviso temporal (franja superior + horario en Inicio, Contacto y mapa).
 * Para un aviso nuevo: cambia `id` (así vuelve a mostrarse a quien cerró el anterior),
 * los textos y `hasta`. Después de `hasta` todo vuelve solo al horario normal.
 */
export const AVISO = {
  id: 'cierre-dic-2026',
  // Se deja de mostrar a las 00:00 del 7 de enero (hora de Cancún)
  hasta: '2027-01-07T00:00:00-05:00',
  texto: 'Instalaciones cerradas del 19 de diciembre al 6 de enero.',
  accion: 'Te atendemos por WhatsApp',
  whatsapp:
    'https://wa.me/529987510172?text=' +
    encodeURIComponent('Hola, me gustaría recibir información sobre ICAAS.'),
  horario: 'Cerrado del 19 de diciembre al 6 de enero · reabrimos el 7 de enero',
};

export const HORARIO_PRESENCIAL = 'Lunes a viernes, 8:00 a 15:00';

export function avisoVigente(ahora: Date = new Date()): boolean {
  return ahora.getTime() < new Date(AVISO.hasta).getTime();
}

/** Horario de atención presencial que se muestra en la página. */
export function horarioPresencial(): string {
  return avisoVigente() ? AVISO.horario : HORARIO_PRESENCIAL;
}
