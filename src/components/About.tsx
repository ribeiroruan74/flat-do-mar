import { Star } from "lucide-react";
import { flat, photos, site } from "@/content/site";
import { Img } from "./Img";
import { ImageReveal, Reveal } from "./Reveal";

export function About() {
  const facts = [
    { term: "Hóspedes", value: `Até ${flat.guests} pessoas` },
    { term: "Acomodação", value: `${flat.bedrooms} quarto e ${flat.bathrooms} banheiro, flat inteiro` },
    { term: "Para dormir", value: flat.sleeping.join(", ").replace(/, ([^,]*)$/, " e $1") },
  ];

  return (
    <section id="o-flat" className="section-y" aria-labelledby="o-flat-titulo">
      <div className="container-x grid items-start gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5 md:sticky md:top-28">
          <ImageReveal className="arch relative aspect-[3/4] bg-sand">
            <Img photo={photos.ambiente} sizes="(min-width: 768px) 40vw, 100vw" className="h-full w-full object-cover" />
          </ImageReveal>
          <p className="mt-4 text-sm text-ink-soft">Cama de casal e sofá-cama dividem o mesmo ambiente climatizado.</p>
        </div>

        <div className="md:col-span-6 md:col-start-7 md:pt-10">
          <Reveal>
            <h2 id="o-flat-titulo" className="text-[clamp(2.2rem,4.6vw,3.6rem)] text-sea">
              Um flat inteiro, com o mar por perto e a piscina à vista.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 space-y-5 text-[1.08rem] text-ink/85">
            {flat.description.map((p) => (
              <p key={p} className="max-w-[60ch]">{p}</p>
            ))}
          </Reveal>

          <dl className="mt-12 border-t border-sea/15">
            {facts.map((f) => (
              <div key={f.term} className="grid gap-1 border-b border-sea/15 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="text-sm font-semibold text-leaf-ink">{f.term}</dt>
                <dd className="font-serif text-[1.3rem] leading-snug text-sea">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12">
            <h3 className="font-sans text-sm font-semibold tracking-normal text-leaf-ink">O que o flat oferece</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {flat.amenities.map((a) => (
                <li key={a} className="flex items-baseline gap-3 text-[1rem]">
                  <span aria-hidden className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-leaf" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={site.airbnbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-sand px-5 py-3 text-[0.95rem] text-sea transition-colors hover:bg-sand-deep"
          >
            <Star aria-hidden className="size-4 fill-sea" strokeWidth={0} />
            <span>
              <strong className="font-semibold">{flat.rating.score}</strong> de 5 em {flat.rating.reviews} avaliações no Airbnb
              {flat.rating.superhost && <> · anfitriã Superhost</>}
            </span>
            <span className="sr-only">(abre o anúncio em nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
