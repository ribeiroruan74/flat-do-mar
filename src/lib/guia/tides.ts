import { localToDate } from "./time";

/**
 * Marés — duas fontes, nesta ordem de prioridade:
 *
 * 1. "marinha": tábua oficial da Marinha do Brasil (estação Porto de Suape),
 *    importada em public/data/mares/suape.json. Alturas acima do nível de
 *    redução (NR), como na tábua impressa.
 * 2. "modelo": previsão automática da Open-Meteo Marine API
 *    (sea_level_height_msl, passos de 15 min, atualizada pelo serviço várias
 *    vezes ao dia). Usada quando a tábua oficial não cobre a data. Os
 *    extremos são extraídos da série prevista; as alturas são relativas ao
 *    nível médio do mar (outra régua — não comparáveis à tábua oficial).
 *
 * A curva do gráfico é uma interpolação cossenoidal ENTRE extremos.
 */

export type Extreme = { t: string; h: number };
export type TideDB = {
  estacao: { nome: string; fonte: string; fonteUrl: string; referencia: string; fuso: string; aplicabilidade: string };
  anos: number[];
  atualizadoEm: string | null;
  extremos: Extreme[];
};
export type TideEvent = { date: Date; h: number; type: "alta" | "baixa" };
export type TideSource = "marinha" | "modelo";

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

export function events(ex: Extreme[]): TideEvent[] {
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
 * Janelas potencialmente favoráveis às piscinas naturais, recortadas pela luz do dia.
 * - marinha: período em que a curva fica ≤ 0,5 m (referência dos jangadeiros).
 * - modelo: 1h30 antes e depois de cada baixa-mar diurna (a régua do modelo
 *   não permite aplicar o critério de 0,5 m da tábua oficial).
 */
export function favorableWindows(
  ev: TideEvent[],
  dateISO: string,
  daylight: { sunrise: Date; sunset: Date },
  source: TideSource = "marinha",
): { start: Date; end: Date; min: TideEvent }[] {
  const out: { start: Date; end: Date; min: TideEvent }[] = [];
  const step = 5 * 60000;
  const lows = eventsOn(ev, dateISO).filter((e) => e.type === "baixa" && (source === "modelo" || e.h <= POOL_THRESHOLD));
  for (const low of lows) {
    const t0 = low.date.getTime();
    let a = t0 - 90 * 60000;
    let b = t0 + 90 * 60000;
    if (source === "marinha") {
      a = b = t0;
      while ((heightAt(ev, a - step) ?? 99) <= POOL_THRESHOLD && t0 - a < 4 * 3600000) a -= step;
      while ((heightAt(ev, b + step) ?? 99) <= POOL_THRESHOLD && b - t0 < 4 * 3600000) b += step;
    }
    const s = Math.max(a, daylight.sunrise.getTime());
    const e = Math.min(b, daylight.sunset.getTime());
    if (e - s >= 20 * 60000) out.push({ start: new Date(s), end: new Date(e), min: low });
  }
  return out;
}

/* ───────────── Fonte automática: Open-Meteo Marine ───────────── */

const MODEL_KEY = "fdm-guia-mare-modelo-v1";
const MODEL_TTL = 3 * 3600 * 1000;

export async function loadModelTides(lat: number, lon: number): Promise<{ extremos: Extreme[]; fetchedAt: number }> {
  try {
    const raw = localStorage.getItem(MODEL_KEY);
    if (raw) {
      const c = JSON.parse(raw);
      if (Date.now() - c.fetchedAt < MODEL_TTL && c.extremos?.length) return c;
    }
  } catch {}
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    minutely_15: "sea_level_height_msl",
    timezone: "America/Recife",
    past_days: "1",
    forecast_days: "8",
  });
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  const res = await fetch(`https://marine-api.open-meteo.com/v1/marine?${params}`, { signal: ctrl.signal });
  clearTimeout(timer);
  if (!res.ok) throw new Error(`Open-Meteo Marine ${res.status}`);
  const j = await res.json();
  const t: string[] = j.minutely_15?.time ?? [];
  const v: (number | null)[] = j.minutely_15?.sea_level_height_msl ?? [];
  const extremos = extremaFromSeries(t, v);
  if (extremos.length < 8) throw new Error("série de maré insuficiente");
  const out = { extremos, fetchedAt: Date.now() };
  try {
    localStorage.setItem(MODEL_KEY, JSON.stringify(out));
  } catch {}
  return out;
}

/** Máximos e mínimos locais, com refinamento parabólico do horário. */
export function extremaFromSeries(t: string[], v: (number | null)[]): Extreme[] {
  const out: (Extreme & { max: boolean })[] = [];
  for (let i = 1; i < v.length - 1; i++) {
    const [a, b, c] = [v[i - 1], v[i], v[i + 1]];
    if (a == null || b == null || c == null) continue;
    const isMax = b >= a && b > c;
    const isMin = b <= a && b < c;
    if (!isMax && !isMin) continue;
    const denom = a - 2 * b + c;
    const off = denom !== 0 ? Math.max(-0.5, Math.min(0.5, (0.5 * (a - c)) / denom)) : 0;
    const h = Math.round((b - 0.25 * (a - c) * off) * 100) / 100;
    const ms = new Date(`${t[i]}:00-03:00`).getTime() + off * 15 * 60000;
    const local = new Date(ms - 3 * 3600000).toISOString().slice(0, 16);
    const e = { t: local, h, max: isMax };
    const prev = out[out.length - 1];
    if (prev && prev.max === isMax) {
      // dois extremos do mesmo tipo seguidos (ruído): fica o mais extremo
      if (isMax ? h > prev.h : h < prev.h) out[out.length - 1] = e;
      continue;
    }
    out.push(e);
  }
  return out.map(({ t, h }) => ({ t, h }));
}
