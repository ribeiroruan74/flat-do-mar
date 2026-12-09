import { localToDate } from "./time";

/**
 * Marés — base estruturada a partir da tábua oficial da Marinha do Brasil
 * (estação Porto de Suape). Os extremos (preamar e baixa-mar) são os
 * valores oficiais; a curva do gráfico é apenas uma interpolação
 * cossenoidal ENTRE dois extremos oficiais, para visualização.
 */

export type Extreme = { t: string; h: number };
export type TideDB = {
  estacao: { nome: string; fonte: string; fonteUrl: string; referencia: string; fuso: string; aplicabilidade: string };
  anos: number[];
  atualizadoEm: string | null;
  extremos: Extreme[];
};
export type TideEvent = { date: Date; h: number; type: "alta" | "baixa" };

/** Referência usada pelos jangadeiros para as piscinas naturais */
export const POOL_THRESHOLD = 0.5;

let cache: Promise<TideDB> | null = null;
export function loadTides(): Promise<TideDB> {
  if (!cache) {
    cache = fetch("/data/mares/suape.json", { cache: "no-cache" }).then((r) => {
      if (!r.ok) throw new Error(`marés ${r.status}`);
      return r.json();
    });
    cache.catch(() => (cache = null));
  }
  return cache;
}

export function events(db: TideDB): TideEvent[] {
  const ex = db.extremos;
  return ex.map((e, i) => {
    const prev = ex[i - 1]?.h;
    const next = ex[i + 1]?.h;
    const ref = prev ?? next ?? 1;
    return { date: localToDate(e.t), h: e.h, type: e.h > ref ? "alta" : "baixa" };
  });
}

/** Eventos de um dia (hora local) */
export function eventsOn(ev: TideEvent[], dateISO: string): TideEvent[] {
  const start = localToDate(dateISO).getTime();
  const end = start + 86400000;
  return ev.filter((e) => e.date.getTime() >= start && e.date.getTime() < end);
}

/** O dia tem cobertura completa de dados? (há extremo antes e depois) */
export function hasCoverage(ev: TideEvent[], dateISO: string): boolean {
  const start = localToDate(dateISO).getTime();
  const end = start + 86400000;
  return ev.some((e) => e.date.getTime() <= start) && ev.some((e) => e.date.getTime() >= end) && eventsOn(ev, dateISO).length > 0;
}

/** Altura interpolada (cosseno) entre os dois extremos oficiais vizinhos */
export function heightAt(ev: TideEvent[], t: number): number | null {
  for (let i = 0; i < ev.length - 1; i++) {
    const a = ev[i].date.getTime();
    const b = ev[i + 1].date.getTime();
    if (t >= a && t <= b) {
      const p = (t - a) / (b - a);
      return ev[i].h + (ev[i + 1].h - ev[i].h) * (1 - Math.cos(Math.PI * p)) / 2;
    }
  }
  return null;
}

export function nextEvent(ev: TideEvent[], type: "alta" | "baixa", from = Date.now()): TideEvent | null {
  return ev.find((e) => e.type === type && e.date.getTime() > from) ?? null;
}

/** Tendência agora: subindo ou baixando */
export function trend(ev: TideEvent[], now = Date.now()): "subindo" | "baixando" | null {
  const n = ev.find((e) => e.date.getTime() > now);
  if (!n) return null;
  return n.type === "alta" ? "subindo" : "baixando";
}

/**
 * Janelas em que a curva fica ≤ limite (referência para piscinas naturais),
 * recortadas pela luz do dia. Passo de 5 minutos.
 */
export function favorableWindows(
  ev: TideEvent[],
  dateISO: string,
  daylight: { sunrise: Date; sunset: Date },
  threshold = POOL_THRESHOLD,
): { start: Date; end: Date; min: TideEvent }[] {
  const out: { start: Date; end: Date; min: TideEvent }[] = [];
  const lows = eventsOn(ev, dateISO).filter((e) => e.type === "baixa" && e.h <= threshold);
  const step = 5 * 60000;
  for (const low of lows) {
    const t0 = low.date.getTime();
    let a = t0;
    let b = t0;
    while ((heightAt(ev, a - step) ?? 99) <= threshold && t0 - a < 4 * 3600000) a -= step;
    while ((heightAt(ev, b + step) ?? 99) <= threshold && b - t0 < 4 * 3600000) b += step;
    const s = Math.max(a, daylight.sunrise.getTime());
    const e = Math.min(b, daylight.sunset.getTime());
    if (e - s >= 20 * 60000) out.push({ start: new Date(s), end: new Date(e), min: low });
  }
  return out;
}
