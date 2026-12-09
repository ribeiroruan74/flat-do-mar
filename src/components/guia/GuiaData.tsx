"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getWeather, type Weather } from "@/lib/guia/weather";
import { events, hasCoverage, loadModelTides, loadTides, type Extreme, type TideDB, type TideEvent, type TideSource } from "@/lib/guia/tides";
import { guiaMeta, pendencias } from "@/content/guia";
import { todayISO } from "@/lib/guia/time";

type Status = "loading" | "ready" | "error";

type Ctx = {
  weather: Weather | null;
  weatherStatus: Status;
  retryWeather: () => void;
  tideDb: TideDB | null;
  tideEvents: TideEvent[];
  tideStatus: Status;
  /** de onde vieram os dados de maré em uso */
  tideSource: TideSource | null;
  /** quando a previsão automática foi obtida */
  tideFetchedAt: number | null;
  /** true quando a base oficial ainda não tem dados carregados */
  tidesEmpty: boolean;
  now: number;
};

const C = createContext<Ctx | null>(null);

export function GuiaDataProvider({ children }: { children: React.ReactNode }) {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [weatherStatus, setWS] = useState<Status>("loading");
  const [tideDb, setTideDb] = useState<TideDB | null>(null);
  const [tideStatus, setTS] = useState<Status>("loading");
  const [extremos, setExtremos] = useState<Extreme[]>([]);
  const [tideSource, setTideSource] = useState<TideSource | null>(null);
  const [tideFetchedAt, setTideFetchedAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const loadWeather = useCallback(() => {
    setWS("loading");
    getWeather()
      .then((w) => {
        setWeather(w);
        setWS("ready");
      })
      .catch(() => setWS("error"));
  }, []);

  useEffect(() => {
    loadWeather();
    // 1º a tábua oficial; se ela não cobre hoje, previsão automática (Open-Meteo Marine)
    (async () => {
      let db: TideDB | null = null;
      try {
        db = await loadTides();
        setTideDb(db);
        if (hasCoverage(events(db.extremos), todayISO())) {
          setExtremos(db.extremos);
          setTideSource("marinha");
          setTS("ready");
          return;
        }
      } catch {}
      try {
        const m = await loadModelTides(guiaMeta.makia[0], guiaMeta.makia[1]);
        setExtremos(m.extremos);
        setTideFetchedAt(m.fetchedAt);
        setTideSource("modelo");
        setTS("ready");
      } catch {
        setTS(db ? "ready" : "error");
      }
    })();
    const id = setInterval(() => setNow(Date.now()), 60000);
    // Uso interno: lista o que ainda precisa ser confirmado pelos anfitriões.
    if (process.env.NODE_ENV !== "production") console.table(pendencias());
    return () => clearInterval(id);
  }, [loadWeather]);

  const tideEvents = useMemo(() => events(extremos), [extremos]);

  return (
    <C.Provider
      value={{
        weather,
        weatherStatus,
        retryWeather: loadWeather,
        tideDb,
        tideEvents,
        tideStatus,
        tideSource,
        tideFetchedAt,
        tidesEmpty: tideStatus === "ready" && tideEvents.length === 0,
        now,
      }}
    >
      {children}
    </C.Provider>
  );
}

export function useGuia() {
  const c = useContext(C);
  if (!c) throw new Error("useGuia fora do GuiaDataProvider");
  return c;
}
