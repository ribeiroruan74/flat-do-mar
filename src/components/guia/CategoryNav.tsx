"use client";

import { useEffect, useState } from "react";

const items = [
  { id: "hoje", label: "Hoje" },
  { id: "comer", label: "Onde comer" },
  { id: "praias", label: "Praias" },
  { id: "passeios", label: "Passeios" },
  { id: "mare", label: "Maré" },
  { id: "conveniencias", label: "Conveniências" },
  { id: "seu-flat", label: "Seu flat" },
  { id: "mapa", label: "Mapa" },
  { id: "roteiros", label: "Roteiros" },
];

/** Navegação rápida fixa, com a seção atual destacada. */
export function CategoryNav() {
  const [active, setActive] = useState("hoje");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);


  return (
    <nav aria-label="Seções do guia" className="sticky top-16 z-40 border-b border-sea/10 bg-paper/92 backdrop-blur-md md:top-20">
      <ul className="container-x no-scrollbar flex gap-1 overflow-x-auto py-2.5">
        {items.map((i) => (
          <li key={i.id} className="shrink-0">
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "true" : undefined}
              className={`inline-flex min-h-10 items-center rounded-full px-4 text-[0.88rem] font-medium transition-colors duration-300 ${
                active === i.id ? "bg-sea text-paper" : "text-sea/80 hover:bg-sand/70 hover:text-sea"
              }`}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
