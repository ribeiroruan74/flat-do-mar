import { Armchair, Building2, Footprints, Shirt, Umbrella } from "lucide-react";
import { flatItems, guidePhotos } from "@/content/guia";
import { GuideImg } from "./ui";
import { ImageReveal, Reveal } from "../Reveal";

const icons = { chair: Armchair, umbrella: Umbrella, shirt: Shirt, footprints: Footprints, building: Building2 };

export function FlatSection() {
  return (
    <section id="seu-flat" aria-labelledby="flat-titulo" className="section-y bg-sea text-paper">
      <div className="container-x grid items-center gap-12 md:grid-cols-12 md:gap-16">
        <ImageReveal className="relative hidden overflow-hidden rounded-[1.75rem] md:col-span-5 md:block">
          <GuideImg photo={guidePhotos.varanda} sizes="40vw" className="aspect-[3/4] w-full object-cover" />
        </ImageReveal>
        <div className="md:col-span-7">
          <Reveal>
            <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-sand">SEU FLAT, SEU CONFORTO</p>
            <h2 id="flat-titulo" className="mt-4 max-w-[18ch] text-[clamp(2.2rem,4.6vw,3.4rem)] font-[340] leading-[1.04]">Pequenos detalhes para aproveitar ainda mais.</h2>
            <p className="mt-5 text-paper/70">Itens disponíveis gratuitamente para os hóspedes do Flat do Mar.</p>
          </Reveal>
          <ul className="mt-10 divide-y divide-paper/10 border-y border-paper/10">
            {flatItems.map((f, i) => {
              const I = icons[f.icon as keyof typeof icons];
              return (
                <Reveal as="li" key={f.t} delay={i * 0.04} className="flex items-start gap-5 py-5">
                  <I aria-hidden className="mt-1 size-5 shrink-0 text-sand" strokeWidth={1.4} />
                  <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="font-serif text-[1.35rem]">{f.t}</h3>
                    <p className="text-[0.93rem] text-paper/70 sm:max-w-[26ch] sm:text-right">{f.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
