import { Armchair, Building2, Footprints, Shirt, Umbrella } from "lucide-react";
import { flatItems } from "@/content/guia";
import { SectionHead } from "./ui";
import { Reveal } from "../Reveal";

const icons = { chair: Armchair, umbrella: Umbrella, shirt: Shirt };

export function FlatSection() {
  return (
    <section id="seu-flat" aria-labelledby="flat-titulo" className="section-y bg-sea text-paper">
      <div className="container-x">
        <SectionHead id="flat-titulo" kicker="Seu flat, seu conforto" title="Separamos para você." intro="Itens disponíveis gratuitamente para os hóspedes do Flat do Mar." light />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {flatItems.map((f, i) => {
            const I = icons[f.icon as keyof typeof icons];
            return (
              <Reveal as="li" key={f.t} delay={i * 0.06} className="rounded-3xl bg-paper/[0.07] p-7 ring-1 ring-paper/10">
                <span className="grid size-14 place-items-center rounded-full bg-sand text-sea">
                  <I aria-hidden className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 text-2xl">{f.t}</h3>
                <p className="mt-2 text-paper/78">{f.d}</p>
              </Reveal>
            );
          })}
        </ul>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Reveal className="flex gap-4 rounded-3xl bg-paper/[0.05] p-7 ring-1 ring-paper/10">
            <Footprints aria-hidden className="size-6 shrink-0 text-sand" strokeWidth={1.5} />
            <div>
              <h3 className="text-xl">Acesso de pedestres à praia</h3>
              <p className="mt-2 text-paper/78">Um acesso exclusivo para pedestres leva até o mar, a cerca de 300 a 350 metros do condomínio.</p>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="flex gap-4 rounded-3xl bg-paper/[0.05] p-7 ring-1 ring-paper/10">
            <Building2 aria-hidden className="size-6 shrink-0 text-sand" strokeWidth={1.5} />
            <div>
              <h3 className="text-xl">A vista do rooftop</h3>
              <p className="mt-2 text-paper/78">Suba ao rooftop do Makia para ver o mar no horizonte e perceber como a praia está perto.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
