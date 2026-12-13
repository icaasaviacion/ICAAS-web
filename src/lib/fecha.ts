// Muestra fechas de los artículos en español: «09 Dec 2026» → «9 dic 2026»
const MESES: Record<string, string> = {
  jan: 'ene', feb: 'feb', mar: 'mar', apr: 'abr', may: 'may', jun: 'jun',
  jul: 'jul', aug: 'ago', sep: 'sep', oct: 'oct', nov: 'nov', dec: 'dic',
};

export function fechaCorta(fecha: string): string {
  const m = fecha.trim().match(/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})$/);
  if (!m) return fecha;
  const mes = MESES[m[2].toLowerCase()];
  return mes ? `${Number(m[1])} ${mes} ${m[3]}` : fecha;
}
