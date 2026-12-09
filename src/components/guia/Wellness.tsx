"use client";

import { useState } from "react";
import { massagem } from "@/content/guia";
import { site } from "@/content/site";
import { GuideImg, PhotoCredit, Sheet, WhatsAppButton } from "./ui";
import { ImageReveal, Reveal } from "../Reveal";

export function Wellness() {
  const [open, setOpen] = useState(false);
  const hasDirect = !!massagem.whatsapp;
  const hostWhats = site.whatsappNumber;

  return (
    <section id="bem-estar" aria-labelledby="bem-estar-titulo" className="section-y bg-[#efe9df]">
      <div className="container-x grid items-center gap-10 md:grid-cols-12 md:gap-16">
        <ImageReveal className="relative overflow-hidden rounded-[1.75rem] md:col-span-6">
          <GuideImg photo={massagem.foto} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]" />
          <PhotoCredit photo={massagem.foto} />
        </ImageReveal>
        <Reveal className="md:col-span-6">
          <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-leaf-ink">RELAXAMENTO E BEM-ESTAR</p>
          <h2 id="bem-estar-titulo" className="mt-4 text-[clamp(2.3rem,5vw,3.8rem)] font-[320] leading-[1.02] text-sea">{massagem.titulo}</h2>
          <p className="mt-6 max-w-[44ch] text-[1.05rem] leading-relaxed text-ink/75">{massagem.subtitulo}</p>
          <ul className="mt-8 space-y-3 border-l border-sea/15 pl-5 text-ink/80">
            {massagem.destaques.map((d) => <li key={d}>{d}</li>)}
          </ul>
          <div className="mt-9">
            {hasDirect ? (
              <WhatsAppButton number={massagem.whatsapp} label="Consultar massagem" message="Olá! Estou hospedado(a) no Makia e gostaria de consultar a disponibilidade de massagem." />
            ) : (
              <button type="button" onClick={() => setOpen(true)} className="btn btn-sea">Consultar massagem</button>
            )}
          </div>
        </Reveal>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Massagem no Makia">
        <p className="text-ink/80">O serviço de massagem funciona dentro do condomínio, mediante agendamento e disponibilidade.</p>
        {massagem.comoAgendar ? (
          <p className="mt-4 text-ink/80">{massagem.comoAgendar}</p>
        ) : (
          <p className="mt-4 text-ink/80">Para consultar horários, modalidades e valores, fale com os anfitriões — eles ajudam com o agendamento.</p>
        )}
        {massagem.modalidades.length > 0 && (
          <ul className="mt-5 divide-y divide-sea/8 border-y border-sea/8">
            {massagem.modalidades.map((m) => (
              <li key={m.nome} className="flex justify-between gap-4 py-3 text-[0.94rem]">
                <span className="text-sea">{m.nome}</span>
                <span className="text-ink-soft">{[m.duracao, m.valor].filter(Boolean).join(" · ")}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6">
          {hostWhats ? (
            <WhatsAppButton number={hostWhats} label="Falar com os anfitriões" message="Olá! Estou no Flat do Mar e gostaria de agendar uma massagem no Makia." />
          ) : (
            <a href={site.airbnbUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sea">Falar com os anfitriões</a>
          )}
        </div>
        <p className="mt-4 text-xs text-ink-soft">A foto é ilustrativa e não mostra o espaço do Makia.</p>
      </Sheet>
    </section>
  );
}
