"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { photos, type Photo } from "@/content/site";
import { Img } from "./Img";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";

/** Ordem da navegação no lightbox: o flat primeiro, depois o condomínio. */
const all: Photo[] = [
  photos.quarto,
  photos.varanda,
  photos.sala,
  photos.cozinha,
  photos.cozinhaDetalhe,
  photos.ambiente,
  photos.piscina,
  photos.entrada,
];

/** Composição editorial: proporções e alturas propositalmente diferentes. */
const layout = [
  { i: 0, cls: "col-span-2 md:col-span-7 aspect-[4/3]" },
  { i: 1, cls: "col-span-1 md:col-span-5 aspect-[3/4] md:aspect-[4/5] md:mt-24" },
  { i: 2, cls: "col-span-1 md:col-span-4 aspect-[3/4] md:-mt-10" },
  { i: 3, cls: "col-span-1 md:col-span-4 aspect-[3/4] md:mt-16" },
  { i: 4, cls: "col-span-1 md:col-span-4 aspect-[3/4]" },
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="galeria" className="section-y bg-sand" aria-labelledby="galeria-titulo">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h2 id="galeria-titulo" className="max-w-[16ch] text-[clamp(2.2rem,4.6vw,3.6rem)] text-sea">
              Cada canto, do jeito que você vai encontrar.
            </h2>
          </Reveal>
          <button type="button" onClick={() => setIndex(0)} className="btn btn-ghost self-start md:self-auto">
            <Expand aria-hidden className="size-4" strokeWidth={1.8} />
            Ver as {all.length} fotos
          </button>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-6">
          {layout.map(({ i, cls }) => {
            const p = all[i];
            return (
              <li key={p.src} className={cls}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group relative block h-full w-full overflow-hidden bg-sand-deep text-left"
                  aria-label={`Ampliar foto: ${p.caption ?? p.alt}`}
                >
                  <Img
                    photo={p}
                    sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 34vw, 50vw"}
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  />
                  {p.caption && (
                    <span className="pointer-events-none absolute bottom-0 left-0 m-3 rounded-full bg-paper/90 px-3 py-1 text-[0.8rem] font-medium text-sea opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                      {p.caption}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <Lightbox photos={all} index={index} onChange={setIndex} />
    </section>
  );
}
