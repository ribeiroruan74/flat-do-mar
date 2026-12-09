"use client";

import { Car, Fish, Glasses, Moon, Sailboat, Sunset, TreePalm, TriangleAlert, Umbrella, Waves } from "lucide-react";
import { experiences, guidePhotos } from "@/content/guia";
import { hora, localToDate, todayISO } from "@/lib/guia/time";
import { useGuia } from "./GuiaData";
import { DistanceTag, GuideImg, MapsButton, PhotoCredit, SectionHead } from "./ui";
import { ImageReveal, Reveal } from "../Reveal";

const icons = { car: Car, sailboat: Sailboat, fish: Fish, waves: Waves, glasses: Glasses, palmtree: TreePalm, umbrella: Umbrella } as const;

function SunsetToday() {
  const { weather, weatherStatus, now } = useGuia();
  const d = weather?.daily.find((x) => x.date === todayISO(new Date(now)));
  if (!d) return <span className="text-paper/70">{weatherStatus === "loading" ? "carregando…" : "previsão indisponível no momento"}</span>;
  return <span className="font-serif text-3xl">{hora(localToDate(d.sunset))}</span>;
}

export function ExperiencesSection() {
  const { jangada, vila, maracaipe, outras } = experiences;
  return (
    <section id="passeios" aria-labelledby="passeios-titulo" className="section-y bg-sand/45">
      <div className="container-x">
        <SectionHead id="passeios-titulo" kicker="Passeios e experiências" title="Para levar na memória." intro="Os passeios clássicos da região, com o que vale saber antes de ir." />

        {/* Jangada */}
        <div className="mt-14 grid items-center gap-8 md:grid-cols-12 md:gap-12">
          <ImageReveal className="relative overflow-hidden rounded-[2rem] md:col-span-6">
            <GuideImg photo={jangada.foto} sizes="(min-width: 768px) 46vw, 100vw" className="aspect-[4/3] w-full object-cover" />
            <PhotoCredit photo={jangada.foto} />
          </ImageReveal>
          <Reveal className="md:col-span-6">
            <DistanceTag d={jangada.distancia} />
            <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)] text-sea">{jangada.nome}</h3>
            <p className="mt-4 text-ink/80">{jangada.resumo}</p>
            <dl className="mt-6 space-y-4">
              {jangada.pontos.map((p) => (
                <div key={p.t} className="border-l-2 border-leaf/50 pl-4">
                  <dt className="font-semibold text-sea">{p.t}</dt>
                  <dd className="mt-1 text-[0.95rem] text-ink/75">{p.d}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <MapsButton coords={jangada.coords} />
              <a href="#mare" className="btn btn-ghost min-h-11 px-5 py-2.5 text-[0.9rem]">Ver janelas de maré</a>
            </div>
          </Reveal>
        </div>

        {/* Vila à noite */}
        <Reveal className="relative mt-20 overflow-hidden rounded-[2rem] bg-sea-ink text-paper">
          <div className="absolute inset-0">
            <GuideImg photo={vila.foto} sizes="100vw" className="h-full w-full object-cover opacity-45" />
          </div>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgb(15_42_50/0.95)_0%,rgb(15_42_50/0.75)_50%,rgb(15_42_50/0.35)_100%)]" />
          <div className="relative grid gap-8 p-7 md:grid-cols-12 md:p-12">
            <div className="md:col-span-7">
              <p className="flex items-center gap-2 text-[0.78rem] font-semibold tracking-[0.2em] text-sand">
                <Moon aria-hidden className="size-4" strokeWidth={1.8} /> {vila.nome.toUpperCase()}
              </p>
              <h3 className="mt-4 text-[clamp(2rem,4vw,3.1rem)]">{vila.titulo}</h3>
              <p className="mt-4 max-w-[50ch] text-paper/85">{vila.resumo}</p>
              <div className="mt-6"><DistanceTag d={vila.distancia} light /></div>
              <div className="mt-7"><MapsButton coords={vila.coords} variant="ghost-light" /></div>
            </div>
            <ul className="grid grid-cols-2 gap-2 self-end md:col-span-5">
              {vila.itens.map((i) => (
                <li key={i} className="rounded-2xl bg-paper/10 px-4 py-3 text-[0.9rem] backdrop-blur-sm">{i}</li>
              ))}
            </ul>
          </div>
          <PhotoCredit photo={vila.foto} />
        </Reveal>

        {/* Maracaípe */}
        <div className="mt-20 grid items-center gap-8 md:grid-cols-12 md:gap-12">
          <Reveal className="order-2 md:order-1 md:col-span-6">
            <DistanceTag d={maracaipe.distancia} />
            <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)] text-sea">{maracaipe.nome}</h3>
            <p className="mt-4 text-ink/80">{maracaipe.resumo}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {maracaipe.itens.map((d) => (
                <li key={d} className="rounded-full bg-paper px-3.5 py-1.5 text-[0.85rem] text-sea ring-1 ring-sea/10">{d}</li>
              ))}
            </ul>
            <p role="note" className="mt-6 flex gap-2.5 rounded-2xl bg-[#f3e3c3]/70 p-4 text-[0.92rem] text-[#6b4a12]">
              <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.8} />
              {maracaipe.trilha}
            </p>
            <div className="mt-7"><MapsButton coords={maracaipe.coords} /></div>
          </Reveal>
          <div className="relative order-1 md:order-2 md:col-span-6">
            <ImageReveal className="relative overflow-hidden rounded-[2rem]">
              <GuideImg photo={maracaipe.foto} sizes="(min-width: 768px) 46vw, 100vw" className="aspect-[4/3] w-full object-cover" />
              <PhotoCredit photo={maracaipe.foto} />
            </ImageReveal>
            <div className="absolute -bottom-6 left-5 rounded-2xl bg-sea px-5 py-4 text-paper shadow-xl md:left-8">
              <p className="flex items-center gap-1.5 text-[0.78rem] text-paper/70"><Sunset aria-hidden className="size-4 text-sand" strokeWidth={1.7} /> Pôr do sol hoje</p>
              <p className="mt-0.5"><SunsetToday /></p>
            </div>
          </div>
        </div>

        {/* Outras */}
        <h3 className="mt-24 font-sans text-sm font-semibold tracking-normal text-leaf-ink">Outras experiências</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {outras.map((o, i) => {
            const I = icons[o.icon as keyof typeof icons];
            return (
              <Reveal as="li" key={o.t} delay={(i % 4) * 0.05} className="rounded-3xl bg-paper p-6 ring-1 ring-sea/8">
                <I aria-hidden className="size-6 text-leaf-ink" strokeWidth={1.5} />
                <h4 className="mt-4 font-serif text-xl text-sea">{o.t}</h4>
                <p className="mt-2 text-[0.92rem] text-ink/75">{o.d}</p>
              </Reveal>
            );
          })}
          <Reveal as="li" className="relative overflow-hidden rounded-3xl sm:col-span-2 lg:col-span-1">
            <GuideImg photo={guidePhotos.mangue} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw" className="h-full min-h-[14rem] w-full object-cover" />
            <PhotoCredit photo={guidePhotos.mangue} />
          </Reveal>
        </ul>
        <p className="mt-6 max-w-[70ch] text-sm text-ink-soft">Valores, horários e operadores variam. Contrate profissionais credenciados e combine tudo antes de sair.</p>
      </div>
    </section>
  );
}
