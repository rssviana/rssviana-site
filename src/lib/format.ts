const MONTHS = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

// As datas do frontmatter são dias de calendário, então formatamos em UTC
// para não “voltar um dia” por causa do fuso.

/** "DEZ 03, 2026" */
export function formatDay(date: Date): string {
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${MONTHS[date.getUTCMonth()]} ${d}, ${date.getUTCFullYear()}`;
}

/** "SET 2026" */
export function formatMonth(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** "2025–2026" (ou só "2026" quando começa e termina no mesmo ano) */
export function formatYears(start: number, end?: number): string {
  if (!end || end === start) return String(start);
  return `${start}–${end}`;
}
