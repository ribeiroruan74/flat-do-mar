"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloudRain, Heart, Sun, Sunset, Users, Waves } from "lucide-react";
import { guiaMeta, itineraries, type Step } from "@/content/guia";
import { favorableWindows, hasCoverage } from "@/lib/guia/tides";
import { addDaysISO, diaCurto, hora, localToDate, todayISO } from "@/lib/guia/time";
import { sunTimes } from "@/lib/guia/sun";
import { useGuia } from "./GuiaData";
import { GuideImg, PhotoCredit, SectionHead } from "./ui";
import { Reveal } from "../Reveal";

const tabIcons = { perfeito: Sun, romantico: Heart, familia: Users } as const;

export function Itineraries() {
  const { weather, tideEvents, tideStatus, tidesEmpty, tideSource, now } = useGuia();
  const [tab, setTab] = useState(itineraries[0].id);
  const today = todayISO(new Date(now));
  const [date, setDate] = useState(today);
  const days = Array.from({ length: 7 }, (_, i) => addDaysISO(today, i));
  const it = itineraries.find((i) => i.id === tab)!;

  const wDay = weather?.daily.find((d) => d.date === date);
  const daylight = wDay
    ? { sunrise: localToDate(wDay.sunrise), sunset: localToDate(wDay.sunset) }
    : sunTimes(date, guiaMeta.makia[0], guiaMeta.makia[1]);
  const tidesOk = tideStatus === "ready" && !tidesEmpty && hasCoverage(tideEvents, date);
  const wins = tidesOk ? favorableWindows(tideEvents, date, daylight, tideSource ?? "marinha") : [];
  const rainy = (wDay?.rainProb ?? 0) >= 60;

  function adapt(s: Step): { note?: string; alt?: string; icon?: React.ReactNode } {
    if (s.requer === "mare-baixa") {
      if (!tidesOk) return { note: "Confira a maré antes de ir — não há previsão para este dia no guia.", icon: <Waves className="size-4" /> };
      if (wins.length) return { note: `Maré baixa prevista: ${wins.map((w) => `${hora(w.start)}–${hora(w.end)}`).join(" e ")}.`, icon: <Waves className="size-4" /> };
      return { alt: s.alternativa, icon: <Waves className="size-4" /> };
    }
    if (s.requer === "sem-chuva" && rainy) return { alt: s.alternativa ?? `Chance de chuva de ${wDay?.rainProb}% neste dia.`, icon: <CloudRain className="size-4" /> };
    if (s.requer === "por-do-sol") return { note: `Pôr do sol previsto às ${hora(daylight.sunset)}.`, icon: <Sunset className="size-4" /> };
    return {};
  }

  return (
    <section id="roteiros" aria-labelledby="roteiros-titulo" className="section-y">
      <div className="container-x">
        <SectionHead id="roteiros-titulo" kicker="Roteiros sugeridos" title="Três jeitos de viver um dia aqui." intro="Escolha o roteiro e o dia: as sugestões se ajustam à previsão do tempo e à maré." />

        <Reveal className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Roteiros" className="inline-flex flex-wrap gap-2">
            {itineraries.map((i) => {
              const I = tabIcons[i.id as keyof typeof tabIcons];
              return (
                <button
                  key={i.id}
                  role="tab"
                  id={`tab-${i.id}`}
                  aria-selected={tab === i.id}
                  aria-controls="roteiro-painel"
                  onClick={() => setTab(i.id)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.92rem] font-medium transition-colors ${tab === i.id ? "bg-sea text-paper" : "bg-sand/60 text-sea hover:bg-sand"}`}
                >
                  <I aria-hidden className="size-4" strokeWidth={1.8} /> {i.titulo}
                </button>
              );
            })}
          </div>
          <label className="flex items-center gap-3 text-[0.9rem] text-ink-soft">
            Para o dia
            <select value={date} onChange={(e) => setDate(e.target.value)} className="min-h-11 rounded-full border border-sea/20 bg-paper px-4 font-medium capitalize text-sea">
              {days.map((d, i) => (
                <option key={d} value={d}>{i === 0 ? "Hoje" : i === 1 ? "Amanhã" : diaCurto(localToDate(d))}</option>
              ))}
            </select>
          </label>
        </Reveal>

        <div id="roteiro-painel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div key={tab + date} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              <div className="relative mb-10 overflow-hidden rounded-[1.75rem]">
                <GuideImg photo={it.foto} sizes="(min-width: 1280px) 78rem, 100vw" className="aspect-[16/10] w-full object-cover sm:aspect-[21/9]" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(15_42_50/0.8)_100%)]" />
                <p className="absolute inset-x-0 bottom-0 max-w-[30ch] p-6 font-serif text-[clamp(1.5rem,3vw,2.2rem)] leading-tight text-paper md:p-10">{it.tom}</p>
                <PhotoCredit photo={it.foto} className="right-3 top-3" />
              </div>
              {wDay && (
                <p className="mt-2 text-[0.9rem] text-ink-soft">
                  Previsão: {Math.round(wDay.tMin)}°–{Math.round(wDay.tMax)}°, chuva {wDay.rainProb ?? "—"}%.
                </p>
              )}
              <ol className="mt-8 grid gap-0">
                {it.passos.map((s, i) => {
                  const a = adapt(s);
                  return (
                    <li key={s.t} className="relative grid grid-cols-[5.5rem_1fr] gap-4 pb-8 md:grid-cols-[8rem_1fr]">
                      {i < it.passos.length - 1 && <span aria-hidden className="absolute left-[5.5rem] top-3 h-full w-px -translate-x-[calc(0.5rem+0.5px)] bg-sea/15 md:left-[8rem]" />}
                      <p className="pt-0.5 text-[0.85rem] font-semibold text-leaf-ink">{s.hora}</p>
                      <div className="relative pl-4">
                        <span aria-hidden className="absolute -left-[0.8rem] top-1.5 size-2.5 rounded-full bg-sea ring-4 ring-paper" />
                        <h3 className="font-serif text-xl text-sea">{a.alt ? "Plano B" : s.t}</h3>
                        <p className="mt-1 text-[0.95rem] text-ink/75">{a.alt ?? s.d}</p>
                        {a.note && (
                          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-leaf/12 px-3 py-1 text-[0.82rem] text-leaf-ink">
                            <span aria-hidden>{a.icon}</span>
                            {a.note}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
