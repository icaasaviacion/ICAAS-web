/**
 * Opciones del campo «Carrera o curso» de los formularios (Inicio y Contacto).
 * El texto de cada opción es lo que llega a la hoja de Google Sheets.
 */
export const OPCIONES_FORMULARIO: { grupo: string; opciones: string[] }[] = [
  {
    grupo: 'Carreras',
    opciones: ['Sobrecargo de Aviación', 'Oficial de Operaciones'],
  },
  {
    grupo: 'Cursos y experiencias',
    opciones: ['Sobrecargo Ejecutivo VIP', 'Entrenador sintético de vuelo', 'Simulador de realidad virtual'],
  },
  {
    grupo: 'Próximamente (lista de espera)',
    opciones: ['Introducción al A320', 'CRM', 'CFIT', 'ALAR'],
  },
];
