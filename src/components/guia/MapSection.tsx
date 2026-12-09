"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { categoryLabels, mapPlaces, type Category } from "@/content/guia";
import { SectionHead } from "./ui";
import { Reveal } from "../Reveal";

const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <MapPlaceholder text="Carregando mapa…" />,
});

const filters: Category[] = ["praias", "comer", "passeios", "conveniencias", "servicos"];

export function MapSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<Set<Category>>(new Set(filters));

  // Só baixa o Leaflet e os blocos do mapa quando a seção se aproxima da tela
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setVisible(true), io.disconnect()), { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = (c: Category) =>
    setActive((s) => {
      const n = new Set(s);
      if (n.has(c)) n.delete(c);
      else n.add(c);
      return n;
    });

  const places = mapPlaces.filter((p) => p.categoria === "base" || active.has(p.categoria));

  return (
    <section id="mapa" aria-labelledby="mapa-titulo" className="section-y bg-sand/45">
      <div className="container-x">
        <SectionHead id="mapa-titulo" kicker="Mapa da região" title="Tudo a partir do Makia." intro="Toque em um ponto para ver a distância aproximada e abrir a rota no Google Maps. Use os filtros para escolher o que ver." />

        <Reveal className="mt-8">
          <div role="group" aria-label="Filtrar locais por categoria" className="flex flex-wrap gap-2">
            {filters.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={active.has(c)}
                onClick={() => toggle(c)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[0.9rem] font-medium transition-colors ${
                  active.has(c) ? "bg-sea text-paper" : "bg-paper text-sea ring-1 ring-sea/15 hover:ring-sea/40"
                }`}
              >
                <span aria-hidden className={`size-2.5 rounded-full cat-${c}`} />
                {categoryLabels[c]}
              </button>
            ))}
          </div>
        </Reveal>

        <div ref={ref} className="relative mt-6 h-[68svh] min-h-[26rem] overflow-hidden rounded-[2rem] bg-sand ring-1 ring-sea/10 md:h-[38rem]">
          {visible ? <LeafletMap places={places} /> : <MapPlaceholder text="O mapa carrega ao chegar aqui." />}
        </div>
        <p className="mt-4 max-w-[75ch] text-xs text-ink-soft">
          Distâncias aproximadas a partir da portaria do Makia: de carro, pela rota por estrada (OpenStreetMap/OSRM); a pé, estimadas a 4,5 km/h ou informadas pelos anfitriões. Confirme sempre o trajeto no Google Maps. Mapa © colaboradores do OpenStreetMap.
        </p>
      </div>
    </section>
  );
}

function MapPlaceholder({ text }: { text: string }) {
  return <div className="grid h-full place-items-center text-sm text-sea/70">{text}</div>;
}
