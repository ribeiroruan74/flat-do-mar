import { Camera, Fish, Hand, Leaf, TriangleAlert } from "lucide-react";
import { beaches, eduardo } from "@/content/guia";
import { DistanceTag, GuideImg, MapsButton, PhotoCredit, SectionHead, WhatsAppButton } from "./ui";
import { ImageReveal, Reveal } from "../Reveal";

export function BeachesSection() {
  const { frente, cupe, muroAlto } = beaches;
  return (
    <section id="praias" aria-labelledby="praias-titulo" className="section-y">
      <div className="container-x">
        <SectionHead id="praias-titulo" kicker="Praias e piscinas naturais" title="O mar começa logo ali." intro="Três jeitos de viver o litoral de Muro Alto — a praia em frente, as piscinas do Cupe e a enseada protegida pelos arrecifes." />

        {/* Praia em frente */}
        <div className="mt-14 grid items-center gap-8 md:grid-cols-12 md:gap-12">
          <ImageReveal className="relative overflow-hidden rounded-[2rem] md:col-span-6">
            <GuideImg photo={frente.foto} sizes="(min-width: 768px) 46vw, 100vw" className="aspect-[4/3] w-full object-cover" />
            <PhotoCredit photo={frente.foto} />
          </ImageReveal>
          <Reveal className="md:col-span-6">
            <DistanceTag d={frente.distancia} />
            <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)] text-sea">{frente.nome}</h3>
            <p className="mt-4 text-ink/80">{frente.resumo}</p>
            <p role="note" className="mt-5 flex gap-2.5 rounded-2xl bg-[#f3e3c3]/70 p-4 text-[0.92rem] text-[#6b4a12]">
              <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.8} />
              {frente.aviso}
            </p>
          </Reveal>
        </div>

        {/* Pontal do Cupe */}
        <div className="mt-20 grid items-center gap-8 md:grid-cols-12 md:gap-12">
          <Reveal className="order-2 md:order-1 md:col-span-6">
            <DistanceTag d={cupe.distancia} />
            <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)] text-sea">{cupe.nome}</h3>
            <p className="mt-4 text-ink/80">{cupe.resumo}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {cupe.destaques.map((d) => (
                <li key={d} className="rounded-full bg-sand/70 px-3.5 py-1.5 text-[0.85rem] text-sea">{d}</li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-leaf/12 p-5 text-sea">
              <p className="flex items-center gap-2 font-semibold"><Leaf aria-hidden className="size-4" strokeWidth={1.8} /> Preserve este paraíso</p>
              <ul className="mt-3 space-y-1.5 text-[0.92rem] text-sea/85">
                <li className="flex gap-2"><Fish aria-hidden className="mt-1 size-4 shrink-0" strokeWidth={1.6} /> Não alimente os peixes.</li>
                <li className="flex gap-2"><Hand aria-hidden className="mt-1 size-4 shrink-0" strokeWidth={1.6} /> Não toque nem pise nos corais.</li>
                <li className="flex gap-2"><Leaf aria-hidden className="mt-1 size-4 shrink-0" strokeWidth={1.6} /> Não retire animais marinhos da água.</li>
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <MapsButton coords={cupe.coords} mode="walking" />
              <a href="#mare" className="btn btn-ghost min-h-11 px-5 py-2.5 text-[0.9rem]">Ver a maré de hoje</a>
            </div>
          </Reveal>
          <ImageReveal className="relative order-1 overflow-hidden rounded-[2rem] md:order-2 md:col-span-6">
            <GuideImg photo={cupe.foto} sizes="(min-width: 768px) 46vw, 100vw" className="aspect-[4/3] w-full object-cover" />
            <PhotoCredit photo={cupe.foto} />
          </ImageReveal>
        </div>

        {/* Eduardo */}
        <Reveal className="mt-16 overflow-hidden rounded-[2rem] bg-sea text-paper">
          <div className="grid md:grid-cols-12">
            <div className="relative md:col-span-5">
              <GuideImg photo={eduardo.foto} sizes="(min-width: 768px) 40vw, 100vw" className="h-full max-h-[22rem] w-full object-cover md:max-h-none" />
              <PhotoCredit photo={eduardo.foto} />
            </div>
            <div className="p-7 md:col-span-7 md:p-10">
              <p className="flex items-center gap-2 text-[0.78rem] font-semibold tracking-[0.2em] text-sand">
                <Camera aria-hidden className="size-4" strokeWidth={1.8} /> {eduardo.nome.toUpperCase()}
              </p>
              <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)]">{eduardo.titulo}</h3>
              <p className="mt-4 max-w-[48ch] text-paper/85">{eduardo.descricao}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <WhatsAppButton number={eduardo.whatsapp} label="Agendar minhas fotos" variant="primary" message="Olá, Eduardo! Estou hospedado(a) no Makia e gostaria de agendar fotos no Pontal do Cupe." />
                <span className="text-sm text-paper/65">WhatsApp {eduardo.whatsappLabel}</span>
              </div>
              <p className="mt-6 text-xs text-paper/55">A foto ilustra a vida marinha das piscinas naturais da região; não é um registro do serviço.</p>
            </div>
          </div>
        </Reveal>

        {/* Muro Alto */}
        <div className="mt-20 grid items-start gap-8 md:grid-cols-12 md:gap-12">
          <ImageReveal className="relative overflow-hidden rounded-[2rem] md:col-span-7">
            <GuideImg photo={muroAlto.foto} sizes="(min-width: 768px) 54vw, 100vw" className="aspect-[3/2] w-full object-cover" />
            <PhotoCredit photo={muroAlto.foto} />
          </ImageReveal>
          <Reveal className="md:col-span-5">
            <DistanceTag d={muroAlto.distancia} />
            <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)] text-sea">{muroAlto.nome}</h3>
            <p className="mt-4 text-ink/80">{muroAlto.resumo}</p>
            <ul className="mt-5 space-y-3 border-t border-sea/12 pt-5 text-[0.95rem] text-ink/80">
              {muroAlto.detalhes.map((d) => (
                <li key={d} className="flex gap-2.5"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-leaf" />{d}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <MapsButton coords={muroAlto.coords} />
              <a href="#mare" className="btn btn-ghost min-h-11 px-5 py-2.5 text-[0.9rem]">Consultar a maré</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
