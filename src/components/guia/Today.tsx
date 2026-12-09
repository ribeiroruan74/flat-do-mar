"use client";

import { ArrowDown, ArrowUp, Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSun, Droplets, RefreshCw, Sparkles, Sun, Sunrise, Sunset, Thermometer } from "lucide-react";
import { guiaMeta, beaches } from "@/content/guia";
import { describe, uvLabel, type Weather } from "@/lib/guia/weather";
import { favorableWindows, nextEvent, trend, type TideEvent, type TideSource } from "@/lib/guia/tides";
import { addDaysISO, diaCurto, diaLongo, fmtMetros, hora, localToDate, semana, todayISO } from "@/lib/guia/time";
import { sunTimes } from "@/lib/guia/sun";
import { useGuia } from "./GuiaData";
import { Reveal } from "../Reveal";

const icons = { sun: Sun, "cloud-sun": CloudSun, cloud: Cloud, fog: CloudFog, drizzle: CloudDrizzle, rain: CloudRain, storm: CloudLightning };

export function WeatherIcon({ code, className }: { code: number; className?: string }) {
  const I = icons[describe(code).icon];
  return <I aria-hidden className={className} strokeWidth={1.5} />;
}

function daylightFor(dateISO: string, w: Weather | null) {
  const d = w?.daily.find((x) => x.date === dateISO);
  if (d) return { sunrise: localToDate(d.sunrise), sunset: localToDate(d.sunset) };
  return sunTimes(dateISO, guiaMeta.makia[0], guiaMeta.makia[1]);
}

/** Faixas de horário (luz do dia) com UV < 6 e chuva < 40%, a partir de agora. */
function bestBeachWindows(w: Weather, today: string, now: number): string[] {
  const d = w.daily.find((x) => x.date === today);
  if (!d) return [];
  const rise = localToDate(d.sunrise).getTime();
  const set = localToDate(d.sunset).getTime();
  const ok = w.hourly
    .filter((h) => h.time.startsWith(today))
    .map((h) => ({ t: localToDate(h.time).getTime(), good: (h.uv ?? 99) < 6 && (h.rain ?? 100) < 40 }))
    .filter((h) => h.t >= rise - 1800000 && h.t + 3600000 <= set + 1800000 && h.t + 3600000 > now);
  const ranges: [number, number][] = [];
  for (const h of ok) {
    if (!h.good) continue;
    const last = ranges[ranges.length - 1];
    if (last && last[1] === h.t) last[1] = h.t + 3600000;
    else ranges.push([Math.max(h.t, now), h.t + 3600000]);
  }
  return ranges.filter(([a, b]) => b - a >= 3600000).slice(0, 2).map(([a, b]) => `${hora(new Date(Math.max(a, rise)))}–${hora(new Date(Math.min(b, set)))}`);
}

/** Recomendação contextual — só afirma o que os dados sustentam. */
function recommendations(w: Weather | null, ev: TideEvent[], tidesOk: boolean, now: number, source: TideSource | null): string[] {
  const out: string[] = [];
  const today = todayISO(new Date(now));
  const day = w?.daily.find((d) => d.date === today);
  const daylight = daylightFor(today, w);

  if (tidesOk) {
    const allToday = favorableWindows(ev, today, daylight, source ?? "marinha");
    const wins = allToday.filter((x) => x.end.getTime() > now);
    const tomorrow = addDaysISO(today, 1);
    const nextWin = favorableWindows(ev, tomorrow, daylightFor(tomorrow, w), source ?? "marinha")[0];
    if (wins.length) {
      const x = wins[0];
      const agora = x.start.getTime() <= now;
      const ref = source === "modelo" ? `baixa-mar prevista às ${hora(x.min.date)}` : `mínima de ${fmtMetros(x.min.h)} às ${hora(x.min.date)}, na estação de Suape`;
      out.push(
        source === "modelo"
          ? `${agora ? "Agora" : "Hoje"} a maré está ${agora ? "baixa" : "prevista baixa"} ${agora ? `até cerca de ${hora(x.end)}` : `entre ${hora(x.start)} e ${hora(x.end)}`} (${ref}). Bom momento para caminhar até o Pontal do Cupe — confira o mar ao chegar.`
          : `${agora ? "Agora" : "Hoje"} a maré está ${agora ? "" : "prevista "}baixa o suficiente para as piscinas naturais ${agora ? `até cerca de ${hora(x.end)}` : `entre ${hora(x.start)} e ${hora(x.end)}`} (${ref}). Bom momento para caminhar até o Pontal do Cupe.`,
      );
    } else if (allToday.length) {
      out.push(
        `A janela de maré baixa de hoje já passou.${nextWin ? ` A próxima com luz do dia está prevista para amanhã, entre ${hora(nextWin.start)} e ${hora(nextWin.end)}.` : ""}`,
      );
    } else {
      out.push(
        source === "modelo"
          ? "Hoje não há maré baixa prevista com luz do dia. Que tal aproveitar as piscinas e o rooftop do Makia e deixar o Cupe para outro dia?"
          : "Hoje, durante o dia, a maré não fica abaixo de 0,5 m na estação de Suape — as piscinas naturais tendem a ficar menos aparentes. Que tal aproveitar as piscinas e o rooftop do Makia?",
      );
    }
  }

  if (w && day) {
    const best = bestBeachWindows(w, today, now);
    if (best.length) out.push(`Melhor período para a praia hoje: ${best.join(" e ")} — UV mais baixo e pouca chance de chuva.`);
    const rain = Math.max(day.rainProb ?? 0, w.now.rainProb ?? 0);
    if (rain >= 70) out.push(`Chance de chuva alta hoje (${rain}%). Tenha um plano B coberto — o Restaurante Onze e a Vila são boas opções.`);
    else if (rain >= 40) out.push(`Pode chover em alguns momentos (${rain}%). Leve uma canga extra e acompanhe o céu antes de ir para a praia.`);
    if ((day.uvMax ?? 0) >= 8) out.push(`Índice UV ${uvLabel(day.uvMax!)} hoje (máx. ${Math.round(day.uvMax!)}). Protetor solar, chapéu e sombra, sobretudo no fim da manhã e no início da tarde.`);
    const sunset = localToDate(day.sunset);
    if (sunset.getTime() > now && rain < 70) {
      out.push(`Pôr do sol às ${hora(sunset)}. Para vê-lo no Pontal de Maracaípe (~${beaches.maracaipe.distancia.minutos} min de carro), saia com folga.`);
    }
  }
  return out;
}

export function Today() {
  const { weather: w, weatherStatus, retryWeather, tideEvents, tideStatus, tidesEmpty, tideSource, now } = useGuia();
  const today = todayISO(new Date(now));
  const day = w?.daily.find((d) => d.date === today);
  const tidesOk = tideStatus === "ready" && !tidesEmpty;
  const nextHigh = tidesOk ? nextEvent(tideEvents, "alta", now) : null;
  const nextLow = tidesOk ? nextEvent(tideEvents, "baixa", now) : null;
  const tr = tidesOk ? trend(tideEvents, now) : null;
  const recs = recommendations(w, tideEvents, tidesOk, now, tideSource);

  return (
    <section id="hoje" aria-labelledby="hoje-titulo" className="section-y bg-sea text-paper">
      <div className="container-x">
        <Reveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-sand">HOJE EM MURO ALTO</p>
          <h2 id="hoje-titulo" className="mt-4 text-[clamp(2.2rem,5vw,3.6rem)] font-[340] first-letter:uppercase">
            {diaLongo(new Date(now))}
          </h2>
          <p className="mt-3 text-paper/70">Muro Alto · horários de Recife</p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* Clima agora */}
          <Reveal className="rounded-3xl bg-paper/[0.07] p-6 ring-1 ring-paper/10 md:p-8 lg:col-span-5">
            {weatherStatus === "loading" && !w && <Skeleton />}
            {weatherStatus === "error" && !w && (
              <div role="status">
                <p className="font-serif text-2xl">Não foi possível carregar a previsão agora.</p>
                <p className="mt-2 text-paper/70">Verifique sua conexão e tente de novo.</p>
                <button type="button" onClick={retryWeather} className="btn btn-ghost-light mt-6 min-h-11">
                  <RefreshCw aria-hidden className="size-4" strokeWidth={1.8} /> Tentar novamente
                </button>
              </div>
            )}
            {w && (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-serif text-[clamp(4rem,10vw,5.5rem)] font-[300] leading-none">{Math.round(w.current.temperature)}°</p>
                    <p className="mt-3 text-lg">{describe(w.current.code).label}</p>
                  </div>
                  <WeatherIcon code={w.current.code} className="size-16 text-sand md:size-20" />
                </div>
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-paper/12 pt-6 text-[0.95rem]">
                  <Stat icon={<Thermometer className="size-4" />} k="Sensação térmica" v={`${Math.round(w.current.apparent)}°`} />
                  <Stat icon={<Droplets className="size-4" />} k="Chance de chuva" v={w.now.rainProb != null ? `${w.now.rainProb}% agora` : "—"} sub={day?.rainProb != null ? `${day.rainProb}% no dia` : undefined} />
                  <Stat icon={<Sun className="size-4" />} k="Índice UV" v={w.now.uv != null ? `${Math.round(w.now.uv)} · ${uvLabel(w.now.uv)}` : "—"} sub={day?.uvMax != null ? `máx. ${Math.round(day.uvMax)} no dia` : undefined} />
                  <Stat icon={<Thermometer className="size-4" />} k="Mín. / máx." v={day ? `${Math.round(day.tMin)}° / ${Math.round(day.tMax)}°` : "—"} />
                  <Stat icon={<Sunrise className="size-4" />} k="Nascer do sol" v={day ? hora(localToDate(day.sunrise)) : "—"} />
                  <Stat icon={<Sunset className="size-4" />} k="Pôr do sol" v={day ? hora(localToDate(day.sunset)) : "—"} />
                </dl>
              </>
            )}
          </Reveal>

          {/* Maré + recomendação */}
          <div className="grid gap-4 lg:col-span-7">
            <Reveal delay={0.05} className="rounded-3xl bg-paper/[0.07] p-6 ring-1 ring-paper/10 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-sans text-sm font-semibold tracking-normal text-sand">{tideSource === "modelo" ? "Maré · previsão automática" : "Maré · estação Porto de Suape"}</h3>
                {tr && <p className="text-sm text-paper/70">Agora: {tr}</p>}
              </div>
              {tideStatus === "loading" && <p className="mt-4 text-paper/70">Carregando tábua de marés…</p>}
              {(tideStatus === "error" || tidesEmpty) && (
                <p role="status" className="mt-4 text-paper/85">
                  Não foi possível carregar a previsão de maré agora. Consulte a{" "}
                  <a className="link-underline" href="https://www.marinha.mil.br/chm/dados-do-segnav-publicacoes/tabuas-das-mares" target="_blank" rel="noopener noreferrer">
                    tábua da Marinha do Brasil
                  </a>{" "}
                  ou pergunte aos profissionais locais.
                </p>
              )}
              {tidesOk && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <TideBox type="alta" e={nextHigh} />
                  <TideBox type="baixa" e={nextLow} />
                </div>
              )}
              {tidesOk && (
                <p className="mt-4 text-xs text-paper/55">
                  {tideSource === "modelo"
                    ? "Previsão automática (Open-Meteo Marine), atualizada várias vezes ao dia. Alturas em relação ao nível médio do mar; horários aproximados."
                    : "Previsão oficial para Suape; nas praias, horários e alturas são aproximados."}
                </p>
              )}
            </Reveal>

            <Reveal delay={0.1} className="rounded-3xl bg-sand p-6 text-sea md:p-8">
              <h3 className="flex items-center gap-2 font-sans text-sm font-semibold tracking-normal text-leaf-ink">
                <Sparkles aria-hidden className="size-4" strokeWidth={1.8} /> Nossa sugestão para hoje
              </h3>
              {recs.length ? (
                <ul className="mt-4 space-y-3">
                  {recs.map((r) => (
                    <li key={r} className="leading-relaxed">{r}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4">Ainda não há dados suficientes para uma sugestão personalizada. Assim que a previsão carregar, ela aparece aqui.</p>
              )}
              <p className="mt-5 text-xs text-sea/65">Sugestões automáticas não garantem condições seguras de banho. Observe o mar e siga a orientação de guarda-vidas e profissionais locais.</p>
            </Reveal>
          </div>
        </div>

        {/* 7 dias */}
        {w && (
          <Reveal className="mt-4">
            <h3 className="sr-only">Previsão para os próximos 7 dias</h3>
            <ol className="grid grid-cols-4 gap-2 sm:grid-cols-7">
              {w.daily.map((d, i) => (
                <li key={d.date} className="rounded-2xl bg-paper/[0.07] px-2 py-4 text-center ring-1 ring-paper/10">
                  <p className="text-sm font-semibold capitalize">{i === 0 ? "Hoje" : semana(localToDate(d.date))}</p>
                  <WeatherIcon code={d.code} className="mx-auto mt-3 size-7 text-sand" />
                  <p className="sr-only">{describe(d.code).label}</p>
                  <p className="mt-3 text-[0.95rem]">
                    {Math.round(d.tMax)}° <span className="text-paper/55">{Math.round(d.tMin)}°</span>
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-paper/70">
                    <Droplets aria-hidden className="size-3" /> {d.rainProb ?? "—"}%
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-xs text-paper/50">
              Previsão: <a className="link-underline" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a> (modelos meteorológicos), atualizada a cada 30 min.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function Stat({ icon, k, v, sub }: { icon: React.ReactNode; k: string; v: string; sub?: string }) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 text-[0.8rem] text-paper/65">
        <span aria-hidden className="text-sand">{icon}</span>
        {k}
      </dt>
      <dd className="mt-1 font-medium">{v}</dd>
      {sub && <dd className="text-xs text-paper/55">{sub}</dd>}
    </div>
  );
}

function TideBox({ type, e }: { type: "alta" | "baixa"; e: TideEvent | null }) {
  const I = type === "alta" ? ArrowUp : ArrowDown;
  return (
    <div className="rounded-2xl bg-paper/[0.06] p-4">
      <p className="flex items-center gap-1.5 text-[0.8rem] text-paper/65">
        <I aria-hidden className="size-4 text-sand" strokeWidth={1.8} /> Próxima maré {type}
      </p>
      {e ? (
        <p className="mt-1">
          <span className="font-serif text-3xl">{hora(e.date)}</span>
          <span className="ml-2 text-paper/80">{fmtMetros(e.h)}</span>
          {todayISO(e.date) !== todayISO() && <span className="ml-2 text-xs text-paper/55">{todayISO(e.date) === addDaysISO(todayISO(), 1) ? "amanhã" : diaCurto(e.date)}</span>}
        </p>
      ) : (
        <p className="mt-1 text-paper/70">Sem dados para os próximos dias.</p>
      )}
    </div>
  );
}

function Skeleton() {
  return (
    <div aria-busy="true" aria-label="Carregando previsão" className="animate-pulse">
      <div className="h-20 w-32 rounded-xl bg-paper/10" />
      <div className="mt-4 h-5 w-40 rounded bg-paper/10" />
      <div className="mt-8 grid grid-cols-2 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-10 rounded bg-paper/10" />
        ))}
      </div>
    </div>
  );
}
