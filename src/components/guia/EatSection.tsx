import { Coffee, MapPin } from "lucide-react";
import { onze } from "@/content/guia";
import { SectionHead, WhatsAppButton } from "./ui";
import { Reveal } from "../Reveal";

export function EatSection() {
  return (
    <section id="comer" aria-labelledby="comer-titulo" className="section-y bg-sand/45">
      <div className="container-x">
        <SectionHead id="comer-titulo" kicker="Onde comer" title="Sabores a poucos passos." intro="Comece o dia sem sair do condomínio." />

        {/* Destaque: Restaurante Onze */}
        <Reveal className="mt-12 overflow-hidden rounded-[2rem] bg-sea text-paper">
          <div className="grid md:grid-cols-12">
            <div className="relative grid min-h-[12rem] place-items-center bg-[radial-gradient(120%_90%_at_20%_10%,#2a5a66_0%,#173c47_55%,#0f2a32_100%)] p-10 md:col-span-4">
              <div className="text-center">
                <Coffee aria-hidden className="mx-auto size-12 text-sand" strokeWidth={1.3} />
                <p className="mt-4 font-serif text-[2.6rem] leading-none">Onze</p>
                <p className="mt-2 text-[0.8rem] font-semibold tracking-[0.2em] text-paper/70">RESTAURANTE · MAKIA</p>
              </div>
            </div>
            <div className="p-7 md:col-span-8 md:p-10">
              <p className="text-[0.78rem] font-semibold tracking-[0.2em] text-sand">DESTAQUE DA CASA</p>
              <h3 className="mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)]">{onze.nome}</h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-paper/75">
                <MapPin aria-hidden className="size-4" strokeWidth={1.7} /> {onze.local}
              </p>
              <p className="mt-5 max-w-[56ch] text-paper/88">{onze.descricao}</p>
              <ul className="mt-6 space-y-2 text-[0.95rem] text-paper/85">
                {onze.destaques.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sand" />
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <WhatsAppButton number={onze.whatsapp} label="Falar com o restaurante" variant="primary" message="Olá! Estou hospedado(a) no Makia e gostaria de informações sobre o café da manhã." />
                <span className="text-sm text-paper/65">WhatsApp {onze.whatsappLabel}</span>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
