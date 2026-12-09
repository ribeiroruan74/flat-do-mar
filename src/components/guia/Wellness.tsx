"use client";

import { anfitrioes, massagem } from "@/content/guia";
import { GuideImg, PhotoCredit } from "./ui";
import { ImageReveal, Reveal } from "../Reveal";

export function Wellness() {
  return (
    <section id="bem-estar" aria-labelledby="bem-estar-titulo" className="section-y bg-[#efe9df]">
      <div className="container-x grid items-center gap-10 md:grid-cols-12 md:gap-16">
        <ImageReveal className="relative overflow-hidden rounded-[1.75rem] md:col-span-6">
          <GuideImg photo={massagem.foto} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]" />
          <PhotoCredit photo={massagem.foto} />
        </ImageReveal>
        <Reveal className="md:col-span-6">
          <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-leaf-ink">RELAXAMENTO E BEM-ESTAR · NO MAKIA</p>
          <h2 id="bem-estar-titulo" className="mt-4 text-[clamp(2.3rem,5vw,3.8rem)] font-[320] leading-[1.02] text-sea">{massagem.titulo}</h2>
          <p className="mt-6 max-w-[44ch] text-[1.05rem] leading-relaxed text-ink/75">{massagem.subtitulo}</p>
          <p className="mt-4 max-w-[44ch] font-serif text-[1.3rem] italic leading-snug text-sea/90">{massagem.descricao}</p>
          <ul className="mt-8 space-y-3 border-l border-sea/15 pl-5 text-ink/80">
            {massagem.destaques.map((d) => <li key={d}>{d}</li>)}
          </ul>
          {massagem.modalidades.length > 0 && (
            <ul className="mt-6 divide-y divide-sea/8 border-y border-sea/8">
              {massagem.modalidades.map((m) => (
                <li key={m.nome} className="flex justify-between gap-4 py-3 text-[0.94rem]">
                  <span className="text-sea">{m.nome}</span>
                  <span className="text-ink-soft">{[m.duracao, m.valor].filter(Boolean).join(" · ")}</span>
                </li>
              ))}
            </ul>
          )}
          {massagem.comoAgendar && <p className="mt-6 text-ink/75">{massagem.comoAgendar}</p>}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            {massagem.link ? (
              <a href={massagem.link} target="_blank" rel="noopener noreferrer" className="btn btn-sea">
                Agendar minha massagem<span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
              </a>
            ) : null}
            <a
              href={`https://wa.me/${anfitrioes.whatsapp}?text=${encodeURIComponent("Olá! Estou hospedado no Flat do Mar e gostaria de informações sobre a massagem no Makia.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[0.92rem] font-medium text-sea"
            >
              Falar com os anfitriões
            </a>
          </div>
          <p className="mt-5 text-xs text-ink-soft">Agendamento direto pelo WhatsApp do serviço. Se o link não abrir, fale com os anfitriões. Foto ilustrativa.</p>
        </Reveal>
      </div>
    </section>
  );
}
