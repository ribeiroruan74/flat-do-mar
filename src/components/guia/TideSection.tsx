"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Info, TriangleAlert } from "lucide-react";
import { guiaMeta } from "@/content/guia";
import { favorableWindows, hasCoverage, heightAt, eventsOn, POOL_THRESHOLD, type TideEvent } from "@/lib/guia/tides";
import { addDaysISO, diaCurto, diaLongo, fmtMetros, hora, localToDate, minutesOfDay, todayISO } from "@/lib/guia/time";
import { sunTimes } from "@/lib/guia/sun";
import { useGuia } from "./GuiaData";
import { SectionHead } from "./ui";
import { Reveal } from "../Reveal";

export function TideSection() {
  const { tideDb, tideEvents, tideStatus, tidesEmpty, tideSource, tideFetchedAt, weather, now } = useGuia();
  const modelo = tideSource === "modelo";
  const today = todayISO(new Date(now));
  const [date, setDate] = useState(today);
  const week = Array.from({ length: 7 }, (_, i) => addDaysISO(today, i));

  const daylight = useMemo(() => {
    const d = weather?.daily.find((x) => x.date === date);
    if (d) return { sunrise: localToDate(d.sunrise), sunset: localToDate(d.sunset) };
    return sunTimes(date, guiaMeta.makia[0], guiaMeta.makia[1]);
  }, [date, weather]);

  const ok = tideStatus === "ready" && !tidesEmpty && hasCoverage(tideEvents, date);
  const dayEvents = ok ? eventsOn(tideEvents, date) : [];
  const windows = ok ? favorableWindows(tideEvents, date, daylight, tideSource ?? "marinha") : [];

  return (
    <section id="mare" aria-labelledby="mare-titulo" className="section-y">
      <div className="container-x">
        <SectionHead
          id="mare-titulo"
          kicker="Tábua de maré"
          title="O mar tem horário. Planeje com a maré."
          intro="Escolha uma data para ver as marés alta e baixa, as alturas previstas e os períodos potencialmente favoráveis às piscinas naturais."
        />

        {/* Seletor de data */}
        <Reveal className="mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" aria-label="Dia anterior" onClick={() => setDate(addDaysISO(date, -1))} className="grid size-11 place-items-center rounded-full border border-sea/20 text-sea transition-colors hover:border-sea">
              <ChevronLeft className="size-5" strokeWidth={1.6} />
            </button>
            <label className="relative">
              <span className="sr-only">Escolher data</span>
              <input
                type="date"
                value={date}
                onChange={(e) => e.target.value && setDate(e.target.value)}
                className="min-h-11 rounded-full border border-sea/20 bg-paper px-5 text-[0.95rem] font-medium text-sea focus:border-sea"
              />
            </label>
            <button type="button" aria-label="Próximo dia" onClick={() => setDate(addDaysISO(date, 1))} className="grid size-11 place-items-center rounded-full border border-sea/20 text-sea transition-colors hover:border-sea">
              <ChevronRight className="size-5" strokeWidth={1.6} />
            </button>
            {date !== today && (
              <button type="button" onClick={() => setDate(today)} className="text-[0.9rem] font-medium text-leaf-ink link-underline">
                Voltar para hoje
              </button>
            )}
          </div>
          <ul className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1" aria-label="Próximos dias">
            {week.map((d, i) => (
              <li key={d} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={d === date}
                  onClick={() => setDate(d)}
                  className={`min-h-11 rounded-full px-4 text-[0.88rem] font-medium capitalize transition-colors ${d === date ? "bg-sea text-paper" : "bg-sand/60 text-sea hover:bg-sand"}`}
                >
                  {i === 0 ? "Hoje" : i === 1 ? "Amanhã" : diaCurto(localToDate(d))}
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          <Reveal className="rounded-3xl bg-white p-5 shadow-[0_1px_0_rgb(23_60_71/0.06),0_20px_50px_-30px_rgb(23_60_71/0.35)] ring-1 ring-sea/8 md:p-8 lg:col-span-8">
            <h3 className="font-serif text-2xl text-sea first-letter:uppercase">{diaLongo(localToDate(date))}</h3>

            {tideStatus === "loading" && <p className="mt-6 text-ink-soft">Carregando tábua de marés…</p>}
            {tideStatus !== "loading" && !ok && (
              <div role="status" className="mt-6 flex gap-3 rounded-2xl bg-sand/60 p-5 text-sea">
                <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0" strokeWidth={1.7} />
                <div>
                  <p className="font-semibold">Dados de maré indisponíveis para esta data.</p>
                  <p className="mt-1 text-[0.95rem] text-sea/80">
                    {tidesEmpty || tideStatus === "error"
                      ? "Não foi possível carregar a previsão de maré agora. "
                      : modelo
                        ? "A previsão automática cobre só os próximos 8 dias. "
                        : "Esta data está fora do período carregado da tábua oficial. "}
                    Para outras datas, consulte a{" "}
                    <a className="link-underline" href="https://www.marinha.mil.br/chm/dados-do-segnav-publicacoes/tabuas-das-mares" target="_blank" rel="noopener noreferrer">
                      tábua da Marinha do Brasil
                    </a>{" "}
                    (estação Porto de Suape) ou os profissionais locais.
                  </p>
                </div>
              </div>
            )}

            {ok && (
              <>
                <TideChart events={tideEvents} date={date} daylight={daylight} windows={windows} now={date === today ? now : null} showThreshold={!modelo} />
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {dayEvents.map((e) => (
                    <li key={e.date.getTime()} className={`rounded-2xl p-4 ${e.type === "alta" ? "bg-sea text-paper" : "bg-sand/70 text-sea"}`}>
                      <p className="flex items-center gap-1 text-[0.78rem] opacity-75">
                        {e.type === "alta" ? <ArrowUp aria-hidden className="size-3.5" /> : <ArrowDown aria-hidden className="size-3.5" />}
                        Maré {e.type}
                      </p>
                      <p className="mt-1 font-serif text-2xl">{hora(e.date)}</p>
                      <p className="text-[0.95rem]">{fmtMetros(e.h)}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Reveal>

          <div className="grid content-start gap-4 lg:col-span-4">
            <Reveal delay={0.05} className="rounded-3xl bg-leaf/12 p-6 text-sea">
              <h3 className="font-sans text-sm font-semibold tracking-normal text-leaf-ink">Janelas para as piscinas naturais</h3>
              {!ok && <p className="mt-3 text-[0.95rem]">Sem previsão de maré para esta data.</p>}
              {ok && windows.length === 0 && (
                <p className="mt-3 text-[0.95rem]">
                  {modelo
                    ? "Nesta data não há maré baixa prevista com luz do dia."
                    : `Nesta data, durante o dia, a maré prevista não fica abaixo de ${fmtMetros(POOL_THRESHOLD)}. As piscinas tendem a ficar menos aparentes.`}
                </p>
              )}
              {ok && windows.length > 0 && (
                <ul className="mt-3 space-y-3">
                  {windows.map((w) => (
                    <li key={w.start.getTime()}>
                      <p className="font-serif text-2xl">
                        {hora(w.start)} – {hora(w.end)}
                      </p>
                      <p className="text-[0.9rem] text-sea/75">{modelo ? `baixa-mar às ${hora(w.min.date)}` : `mínima de ${fmtMetros(w.min.h)} às ${hora(w.min.date)}`}</p>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-4 text-xs text-sea/70">
                {modelo
                  ? "Critério: 1h30 antes e depois de cada maré baixa com luz do dia. Confirme as condições com os jangadeiros e observe o mar ao chegar."
                  : `Critério: maré prevista até ${fmtMetros(POOL_THRESHOLD)} em Suape e com luz do dia — referência usada por jangadeiros. Quanto mais perto de 0 m, melhor.`}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="rounded-3xl bg-white p-6 ring-1 ring-sea/8">
              <h3 className="font-sans text-sm font-semibold tracking-normal text-leaf-ink">Como a maré muda os passeios</h3>
              <ul className="mt-3 space-y-2.5 text-[0.95rem] text-ink/80">
                <li><strong className="text-sea">Maré baixa:</strong> os arrecifes aparecem e formam as piscinas naturais. É a hora do Pontal do Cupe e das jangadas em Porto de Galinhas.</li>
                <li><strong className="text-sea">Maré subindo:</strong> as piscinas vão se desfazendo; os jangadeiros encerram os passeios.</li>
                <li><strong className="text-sea">Maré alta:</strong> menos faixa de areia e mar mais agitado fora das áreas protegidas.</li>
                <li><strong className="text-sea">Lua nova e cheia:</strong> costumam trazer as marés mais baixas do mês.</li>
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-6 flex gap-3 rounded-2xl border border-sea/12 p-5 text-[0.88rem] text-ink/75">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-leaf-ink" strokeWidth={1.7} />
          <div className="space-y-1.5">
            {modelo ? (
              <>
                <p>
                  <strong className="text-sea">Fonte:</strong> previsão automática da{" "}
                  <a className="link-underline" href="https://open-meteo.com/en/docs/marine-weather-api" target="_blank" rel="noopener noreferrer">Open-Meteo Marine API</a>{" "}
                  (modelo oceânico global, nível do mar com maré), para o mar em frente a Muro Alto
                  {tideFetchedAt ? ` · obtida às ${hora(new Date(tideFetchedAt))}` : ""} · atualizada várias vezes ao dia.
                </p>
                <p>
                  É uma previsão por modelo, não a tábua oficial da Marinha: os horários podem diferir alguns minutos, e as alturas são medidas em relação ao nível médio do mar (por isso aparecem valores negativos na maré baixa e não se comparam aos números da tábua impressa). Quando a tábua oficial de Suape estiver importada no guia, ela passa a ser usada automaticamente.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong className="text-sea">Fonte:</strong> {tideDb?.estacao.fonte ?? "Marinha do Brasil — Tábuas das Marés"} · estação {tideDb?.estacao.nome ?? "Porto de Suape (PE)"}
                  {tideDb?.anos.length ? ` · ano(s) ${tideDb.anos.join(", ")}` : ""}
                  {tideDb?.atualizadoEm ? ` · base atualizada em ${tideDb.atualizadoEm.split("-").reverse().join("/")}` : ""}.
                </p>
                <p>{tideDb?.estacao.aplicabilidade ?? "Os horários e alturas nas praias são aproximados em relação à estação."} A curva do gráfico liga os extremos oficiais apenas para visualização.</p>
              </>
            )}
            <p>Estas informações não substituem a orientação de guarda-vidas, jangadeiros e profissionais locais, nem garantem condições seguras de banho.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Gráfico ───────────── */

function TideChart({
  events,
  date,
  daylight,
  windows,
  now,
  showThreshold,
}: {
  events: TideEvent[];
  date: string;
  daylight: { sunrise: Date; sunset: Date };
  windows: { start: Date; end: Date }[];
  now: number | null;
  showThreshold: boolean;
}) {
  const W = 720;
  const H = 260;
  const pad = { l: 40, r: 12, t: 28, b: 30 };
  const start = localToDate(date).getTime();
  const pts: [number, number][] = [];
  for (let m = 0; m <= 1440; m += 10) {
    const h = heightAt(events, start + m * 60000);
    if (h != null) pts.push([m, h]);
  }
  const maxH = Math.max(showThreshold ? 2.8 : 1.4, ...pts.map((p) => p[1])) + 0.2;
  const minH = Math.min(-0.2, ...pts.map((p) => p[1])) - (showThreshold ? 0 : 0.2);
  const gridLines = [-1, 0, 1, 2, 3].filter((h) => h > minH && h < maxH);
  const x = (m: number) => pad.l + (m / 1440) * (W - pad.l - pad.r);
  const y = (h: number) => pad.t + (1 - (h - minH) / (maxH - minH)) * (H - pad.t - pad.b);
  const line = pts.map(([m, h], i) => `${i ? "L" : "M"}${x(m).toFixed(1)},${y(h).toFixed(1)}`).join(" ");
  const area = `${line} L${x(1440)},${y(minH)} L${x(0)},${y(minH)} Z`;
  const sr = minutesOfDay(daylight.sunrise);
  const ss = minutesOfDay(daylight.sunset);
  const dayEvents = eventsOn(events, date);
  const ticks = [0, 3, 6, 9, 12, 15, 18, 21, 24];
  const nowM = now != null ? minutesOfDay(new Date(now)) : null;

  const desc = `Gráfico da maré prevista em ${diaLongo(localToDate(date))}: ${dayEvents.map((e) => `maré ${e.type} às ${hora(e.date)} com ${fmtMetros(e.h)}`).join("; ")}.`;

  return (
    <figure className="mt-6">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={desc} className="h-auto w-full">
        <defs>
          <linearGradient id="tideFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#173c47" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#173c47" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {/* noite */}
        <rect x={x(0)} y={pad.t} width={x(sr) - x(0)} height={H - pad.t - pad.b} fill="#0f2a32" opacity="0.06" />
        <rect x={x(ss)} y={pad.t} width={x(1440) - x(ss)} height={H - pad.t - pad.b} fill="#0f2a32" opacity="0.06" />
        {/* janelas favoráveis */}
        {windows.map((w) => (
          <rect key={w.start.getTime()} x={x(minutesOfDay(w.start))} y={pad.t} width={x(minutesOfDay(w.end)) - x(minutesOfDay(w.start))} height={H - pad.t - pad.b} fill="#667c69" opacity="0.22" rx="4" />
        ))}
        {/* grade */}
        {gridLines.map((h) => (
          <g key={h}>
            <line x1={pad.l} x2={W - pad.r} y1={y(h)} y2={y(h)} stroke="#173c47" strokeOpacity="0.08" />
            <text x={pad.l - 8} y={y(h) + 4} textAnchor="end" fontSize="11" fill="#55605b">{h} m</text>
          </g>
        ))}
        {showThreshold && (
          <>
            <line x1={pad.l} x2={W - pad.r} y1={y(POOL_THRESHOLD)} y2={y(POOL_THRESHOLD)} stroke="#4f6354" strokeDasharray="4 4" strokeOpacity="0.7" />
            <text x={W - pad.r} y={y(POOL_THRESHOLD) - 5} textAnchor="end" fontSize="10.5" fill="#4f6354">{POOL_THRESHOLD.toLocaleString("pt-BR")} m · piscinas</text>
          </>
        )}
        {ticks.map((t) => (
          <text key={t} x={x(t * 60)} y={H - 8} textAnchor="middle" fontSize="11" fill="#55605b">{String(t).padStart(2, "0")}h</text>
        ))}
        <path d={area} fill="url(#tideFill)" />
        <path d={line} fill="none" stroke="#173c47" strokeWidth="2.2" strokeLinejoin="round" />
        {dayEvents.map((e) => {
          const m = minutesOfDay(e.date);
          return (
            <g key={e.date.getTime()}>
              <circle cx={x(m)} cy={y(e.h)} r="4.5" fill={e.type === "alta" ? "#173c47" : "#667c69"} stroke="#fff" strokeWidth="2" />
              <text x={x(m)} y={e.type === "alta" ? y(e.h) - 10 : y(e.h) + 18} textAnchor={m < 90 ? "start" : m > 1290 ? "end" : "middle"} fontSize="11.5" fontWeight="600" fill="#173c47">
                {hora(e.date)} · {e.h.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} m
              </text>
            </g>
          );
        })}
        {nowM != null && (
          <g>
            <line x1={x(nowM)} x2={x(nowM)} y1={pad.t - 6} y2={H - pad.b} stroke="#c2703d" strokeWidth="1.5" />
            <text x={x(nowM)} y={pad.t - 10} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#a0592c">agora</text>
          </g>
        )}
      </svg>
      <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-soft">
        <span className="inline-flex items-center gap-1.5"><span aria-hidden className="inline-block size-3 rounded-sm bg-leaf/40" /> Potencialmente favorável às piscinas</span>
        <span className="inline-flex items-center gap-1.5"><span aria-hidden className="inline-block size-3 rounded-sm bg-sea-ink/10" /> Noite</span>
        <span>Nascer {hora(daylight.sunrise)} · pôr do sol {hora(daylight.sunset)}</span>
      </figcaption>
    </figure>
  );
}
