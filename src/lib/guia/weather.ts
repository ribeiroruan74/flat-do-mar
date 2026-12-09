import { guiaMeta } from "@/content/guia";

/**
 * Previsão do tempo — Open-Meteo (gratuito, sem chave, CORS liberado).
 * https://open-meteo.com · dados de modelos meteorológicos (não é medição local).
 * Cache em localStorage por 30 minutos para economizar dados móveis.
 */

export type Weather = {
  fetchedAt: number;
  current: { time: string; temperature: number; apparent: number; code: number; isDay: boolean };
  /** probabilidade de chuva e UV na hora atual */
  now: { rainProb: number | null; uv: number | null };
  /** previsão hora a hora (chuva e UV), para sugerir o melhor período de praia */
  hourly: { time: string; rain: number | null; uv: number | null }[];
  daily: {
    date: string;
    code: number;
    tMax: number;
    tMin: number;
    rainProb: number | null;
    uvMax: number | null;
    sunrise: string;
    sunset: string;
  }[];
};

const CACHE_KEY = "fdm-guia-clima-v2";
const TTL = 30 * 60 * 1000;

export async function getWeather(): Promise<Weather> {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const c = JSON.parse(raw) as Weather;
      if (Date.now() - c.fetchedAt < TTL) return c;
    }
  } catch {}

  const [lat, lon] = guiaMeta.makia;
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: "temperature_2m,apparent_temperature,weather_code,is_day",
    hourly: "precipitation_probability,uv_index",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset",
    timezone: guiaMeta.timeZone,
    forecast_days: "7",
  });
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal: ctrl.signal });
  clearTimeout(timer);
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  const j = await res.json();

  const hourIdx = (j.hourly.time as string[]).indexOf(String(j.current.time).slice(0, 13) + ":00");
  const w: Weather = {
    fetchedAt: Date.now(),
    current: {
      time: j.current.time,
      temperature: j.current.temperature_2m,
      apparent: j.current.apparent_temperature,
      code: j.current.weather_code,
      isDay: j.current.is_day === 1,
    },
    now: {
      rainProb: hourIdx >= 0 ? j.hourly.precipitation_probability[hourIdx] : null,
      uv: hourIdx >= 0 ? j.hourly.uv_index[hourIdx] : null,
    },
    hourly: (j.hourly.time as string[]).map((time, i) => ({ time, rain: j.hourly.precipitation_probability[i], uv: j.hourly.uv_index[i] })),
    daily: (j.daily.time as string[]).map((date, i) => ({
      date,
      code: j.daily.weather_code[i],
      tMax: j.daily.temperature_2m_max[i],
      tMin: j.daily.temperature_2m_min[i],
      rainProb: j.daily.precipitation_probability_max[i],
      uvMax: j.daily.uv_index_max[i],
      sunrise: j.daily.sunrise[i],
      sunset: j.daily.sunset[i],
    })),
  };
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(w));
  } catch {}
  return w;
}

/** Códigos WMO → texto e ícone */
export function describe(code: number): { label: string; icon: "sun" | "cloud-sun" | "cloud" | "fog" | "drizzle" | "rain" | "storm" } {
  if (code === 0) return { label: "Céu limpo", icon: "sun" };
  if (code <= 2) return { label: "Parcialmente nublado", icon: "cloud-sun" };
  if (code === 3) return { label: "Nublado", icon: "cloud" };
  if (code <= 48) return { label: "Neblina", icon: "fog" };
  if (code <= 57) return { label: "Garoa", icon: "drizzle" };
  if (code <= 67) return { label: "Chuva", icon: "rain" };
  if (code <= 77) return { label: "Precipitação", icon: "rain" };
  if (code <= 82) return { label: "Pancadas de chuva", icon: "rain" };
  return { label: "Trovoadas", icon: "storm" };
}

export function uvLabel(uv: number): string {
  if (uv < 3) return "baixo";
  if (uv < 6) return "moderado";
  if (uv < 8) return "alto";
  if (uv < 11) return "muito alto";
  return "extremo";
}
