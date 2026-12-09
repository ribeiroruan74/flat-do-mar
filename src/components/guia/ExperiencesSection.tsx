"use client";

import { useState } from "react";
import { ArrowUpRight, Waves } from "lucide-react";
import { experiences, type Experience } from "@/content/guia";
import { DistanceTag, GuideImg, MapsButton, PhotoCredit, SectionHead, Sheet } from "./ui";
import { Reveal } from "../Reveal";

export function ExperiencesSection() {
  const [open, setOpen] = useState<Experience | null>(null);
  return (
    <section id="passeios" aria-labelledby="passeios-titulo" className="section-y overflow-hidden">
      <div className="container-x">
        <SectionHead id="passeios-titulo" kicker="Passeios e experiências" title="Para levar na memória." intro="Muitos passeios dependem da maré baixa — confira a tábua antes de combinar." />
      </div>

      <Reveal className="mt-12">
        <ul className="no-scrollbar flex gap-4 overflow-x-auto px-[max(1.25rem,calc((100vw-78rem)/2+1.25rem))] pb-2 md:gap-5">
          {experiences.map((e) => (
            <li key={e.id} className="w-[78vw] max-w-[22rem] shrink-0 sm:w-[20rem]">
              <button type="button" onClick={() => setOpen(e)} className="group block w-full text-left">
                <span className="relative block overflow-hidden rounded-[1.5rem]">
                  <GuideImg photo={e.foto} sizes="(min-width: 640px) 20rem, 78vw" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
                  <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(15_42_50/0.85)_100%)]" />
                  {e.mare && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-paper/90 px-3 py-1 text-[0.72rem] font-medium text-sea backdrop-blur-sm">
                      <Waves aria-hidden className="size-3.5" strokeWidth={1.7} /> Depende da maré
                    </span>
                  )}
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-paper">
                    <span className="font-serif text-[1.55rem] leading-tight">{e.t}</span>
                    <ArrowUpRight aria-hidden className="size-5 shrink-0 opacity-70 transition-opacity group-hover:opacity-100" strokeWidth={1.6} />
                  </span>
                </span>
                <span className="mt-3 block text-[0.92rem] text-ink/70">{e.resumo}</span>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>

      <Sheet open={!!open} onClose={() => setOpen(null)} title={open?.t ?? ""}>
        {open && (
          <div>
            <div className="relative -mx-6 -mt-5 mb-5">
              <GuideImg photo={open.foto} sizes="36rem" className="aspect-[16/9] w-full object-cover" />
              <PhotoCredit photo={open.foto} />
            </div>
            <p className="text-ink/80">{open.resumo}</p>
            {open.mare && (
              <p className="mt-4 flex gap-2 rounded-2xl bg-leaf/12 p-3.5 text-[0.9rem] text-sea">
                <Waves aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.7} />
                <span>Depende da maré. <a href="#mare" onClick={() => setOpen(null)} className="link-underline font-medium">Consultar a tábua</a></span>
              </p>
            )}
            <ul className="mt-4 space-y-2 text-[0.94rem] text-ink/75">{open.detalhes.map((d) => <li key={d}>{d}</li>)}</ul>
            <dl className="mt-5 space-y-3 border-t border-sea/8 pt-4 text-[0.92rem]">
              <div><dt className="font-semibold text-sea">Onde</dt><dd className="text-ink/75">{open.onde}</dd></div>
              <div><dt className="font-semibold text-sea">Como contratar</dt><dd className="text-ink/75">{open.contratar}</dd></div>
              {open.distancia && <div><dt className="font-semibold text-sea">Distância</dt><dd><DistanceTag d={open.distancia} /></dd></div>}
            </dl>
            {open.coords && <div className="mt-6"><MapsButton coords={open.coords} variant="sea" label="Abrir rota" /></div>}
          </div>
        )}
      </Sheet>
    </section>
  );
}
