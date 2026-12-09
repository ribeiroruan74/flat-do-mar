/** Pernambuco não tem horário de verão: America/Recife = UTC−3 o ano todo. */
export const TZ = "America/Recife";
const OFFSET_MS = -3 * 3600 * 1000;

/** "AAAA-MM-DD" de hoje em Recife */
export function todayISO(now = new Date()): string {
  return new Date(now.getTime() + OFFSET_MS).toISOString().slice(0, 10);
}

/** Converte "AAAA-MM-DDTHH:MM" (hora local de Recife) para Date */
export function localToDate(local: string): Date {
  return new Date(`${local.length === 10 ? local + "T00:00" : local}:00-03:00`);
}

export function addDaysISO(iso: string, n: number): string {
  const d = localToDate(iso);
  return todayISO(new Date(d.getTime() + n * 86400000 + 12 * 3600000));
}

const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, ...o });
const fHora = fmt({ hour: "2-digit", minute: "2-digit" });
const fDiaLongo = fmt({ weekday: "long", day: "numeric", month: "long" });
const fDiaCurto = fmt({ weekday: "short", day: "2-digit", month: "2-digit" });
const fSemana = fmt({ weekday: "short" });

export const hora = (d: Date) => fHora.format(d);
export const diaLongo = (d: Date) => fDiaLongo.format(d);
export const diaCurto = (d: Date) => fDiaCurto.format(d).replace(".", "");
export const semana = (d: Date) => fSemana.format(d).replace(".", "");

/** minutos desde 00:00 (hora de Recife) */
export function minutesOfDay(d: Date): number {
  const l = new Date(d.getTime() + OFFSET_MS);
  return l.getUTCHours() * 60 + l.getUTCMinutes();
}

export const fmtMetros = (m: number) => `${m.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m`;

export function fmtDistancia(metros: number): string {
  if (metros < 1000) return `${Math.round(metros / 10) * 10} m`;
  return `${(metros / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km`;
}
