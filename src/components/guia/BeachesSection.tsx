"use client";

import { useState } from "react";
import { Camera, Plus, Sunset, TriangleAlert } from "lucide-react";
import { beaches, eduardo, type GuidePhoto } from "@/content/guia";
import { hora, localToDate, todayISO } from "@/lib/guia/time";
import { useGuia } from "./GuiaData";
import { DistanceTag, GuideImg, Kicker, MapsButton, PhotoCredit, SectionHead, WhatsAppButton } from "./ui";
import { ImageReveal, Reveal } from "../Reveal";

function SunsetToday() {
  const { weather, weatherStatus, now } = useGuia();
  const d = weather?.daily.find((x) => x.date === todayISO(new Date(now)));
  if (!d) return <span className="text-paper/70">{weatherStatus === "loading" ? "carregando…" : "indisponível agora"}</span>;
  return <span className="font-serif text-3xl">{hora(localToDate(d.sunset))}</span>;
}

/** Bloco editorial: foto grande + texto curto + "Saiba mais" expansível. */
function Story({
  photo,
  kicker,
  title,
  lead,
  meta,
  more,
  actions,
  flip = false,
  overlay,
}: {
  photo: GuidePhoto;
  kicker: string;
  title: string;
  lead: string;
  meta?: React.ReactNode;
  more?: React.ReactNode;
  actions?: React.ReactNode;
  flip?: boolean;
  overlay?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
      <ImageReveal className={`relative overflow-hidden rounded-[1.75rem] md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        <GuideImg photo={photo} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/5] w-full object-cover sm:aspect-[4/3]" />
        <PhotoCredit photo={photo} />
        {overlay}
      </ImageReveal>
      <Reveal className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <Kicker>{kicker.toUpperCase()}</Kicker>
        <h3 className="mt-4 text-[clamp(2rem,3.6vw,2.9rem)] font-[340] leading-[1.05] text-sea">{title}</h3>
        {meta && <div className="mt-4">{meta}</div>}
        <p className="mt-5 text-[1.02rem] leading-relaxed text-ink/75">{lead}</p>
        {more && (
          <>
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-5 inline-flex min-h-11 items-center gap-2 text-[0.9rem] font-medium text-sea">
              <Plus aria-hidden className={`size-4 transition-transform duration-300 ${open ? "rotate-45" : ""}`} strokeWidth={1.7} />
              {open ? "Menos detalhes" : "Saiba mais"}
            </button>
            <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <div className="pt-3 text-[0.95rem] leading-relaxed text-ink/75">{more}</div>
              </div>
            </div>
          </>
        )}
        {actions && <div className="mt-7 flex flex-wrap gap-2">{actions}</div>}
      </Reveal>
    </article>
  );
}

function Warn({ children }: { children: React.ReactNode }) {
  return (
    <p role="note" className="flex gap-2.5 rounded-2xl bg-[#f3e3c3]/65 p-4 text-[0.9rem] text-[#6b4a12]">
      <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.8} />
      {children}
    </p>
  );
}

export function BeachesSection() {
  const { frente, cupe, muroAlto, maracaipe } = beaches;
  return (
    <section id="praias" aria-labelledby="praias-titulo" className="section-y bg-sand/40">
      <div className="container-x">
        <SectionHead id="praias-titulo" kicker="Experiências e praias" title="O litoral começa no portão." intro="Da praia em frente ao condomínio ao pôr do sol em Maracaípe." />

        <div className="mt-16 space-y-24 md:space-y-32">
          <Story
            photo={frente.foto}
            kicker={frente.nome}
            title={frente.titulo}
            meta={<DistanceTag d={frente.distancia} />}
            lead={frente.resumo}
            more={<Warn>{frente.aviso}</Warn>}
            actions={<MapsButton coords={frente.coords} mode="walking" />}
          />

          <Story
            flip
            photo={cupe.foto}
            kicker={cupe.nome}
            title={cupe.titulo}
            meta={<DistanceTag d={cupe.distancia} />}
            lead={cupe.resumo}
            more={
              <div className="space-y-4">
                <p>{cupe.condicoes}</p>
                <div>
                  <p className="font-semibold text-sea">Preserve este paraíso</p>
                  <ul className="mt-1.5 space-y-1">{cupe.preservar.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </div>
            }
            actions={
              <>
                <MapsButton coords={cupe.coords} mode="walking" />
                <a href="#mare" className="btn btn-ghost min-h-11 px-5 py-2.5 text-[0.88rem]">Ver a maré</a>
              </>
            }
          />

          {/* Eduardo */}
          <Reveal className="overflow-hidden rounded-[1.75rem] bg-sea text-paper">
            <div className="grid md:grid-cols-12">
              <div className="relative md:col-span-5">
                <GuideImg photo={eduardo.foto} sizes="(min-width: 768px) 40vw, 100vw" className="h-64 w-full object-cover md:h-full" />
                <PhotoCredit photo={eduardo.foto} />
              </div>
              <div className="p-7 md:col-span-7 md:p-12">
                <p className="flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.22em] text-sand">
                  <Camera aria-hidden className="size-4" strokeWidth={1.6} /> {eduardo.nome.toUpperCase()}
                </p>
                <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,2.7rem)] font-[340] leading-tight">{eduardo.titulo}</h3>
                <p className="mt-4 max-w-[46ch] text-paper/80">{eduardo.descricao}</p>
                <div className="mt-8">
                  <WhatsAppButton number={eduardo.whatsapp} label="Agendar minhas fotos" variant="primary" message="Olá, Eduardo! Estou hospedado(a) no Makia e gostaria de agendar fotos no Pontal do Cupe." />
                  <p className="mt-3 text-xs text-paper/55">WhatsApp {eduardo.whatsappLabel} · foto ilustrativa da vida marinha local</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Story
            photo={muroAlto.foto}
            kicker={muroAlto.nome}
            title={muroAlto.titulo}
            meta={<DistanceTag d={muroAlto.distancia} />}
            lead={muroAlto.resumo}
            more={<ul className="space-y-2">{muroAlto.detalhes.map((d) => <li key={d}>{d}</li>)}</ul>}
            actions={<MapsButton coords={muroAlto.coords} />}
          />

          <Story
            flip
            photo={maracaipe.foto}
            kicker={maracaipe.nome}
            title={maracaipe.titulo}
            meta={<DistanceTag d={maracaipe.distancia} />}
            lead={maracaipe.resumo}
            more={
              <div className="space-y-4">
                <p>{maracaipe.destaques.join(" · ")}</p>
                <Warn>{maracaipe.trilha}</Warn>
              </div>
            }
            actions={<MapsButton coords={maracaipe.coords} />}
            overlay={
              <div className="absolute bottom-4 left-4 rounded-2xl bg-sea/90 px-5 py-3.5 text-paper backdrop-blur-sm">
                <p className="flex items-center gap-1.5 text-[0.75rem] text-paper/70"><Sunset aria-hidden className="size-4 text-sand" strokeWidth={1.6} /> Pôr do sol hoje</p>
                <p className="mt-0.5"><SunsetToday /></p>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
