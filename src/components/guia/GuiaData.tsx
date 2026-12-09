"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getWeather, type Weather } from "@/lib/guia/weather";
import { events, loadTides, type TideDB, type TideEvent } from "@/lib/guia/tides";
import { pendencias } from "@/content/guia";

type Status = "loading" | "ready" | "error";

type Ctx = {
  weather: Weather | null;
  weatherStatus: Status;
  retryWeather: () => void;
  tideDb: TideDB | null;
  tideEvents: TideEvent[];
  tideStatus: Status;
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
    loadTides()
      .then((db) => {
        setTideDb(db);
        setTS("ready");
      })
      .catch(() => setTS("error"));
    const id = setInterval(() => setNow(Date.now()), 60000);
    // Uso interno: lista o que ainda precisa ser confirmado pelos anfitriões.
    if (process.env.NODE_ENV !== "production") console.table(pendencias());
    return () => clearInterval(id);
  }, [loadWeather]);

  const tideEvents = useMemo(() => (tideDb ? events(tideDb) : []), [tideDb]);

  return (
    <C.Provider
      value={{
        weather,
        weatherStatus,
        retryWeather: loadWeather,
        tideDb,
        tideEvents,
        tideStatus,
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
