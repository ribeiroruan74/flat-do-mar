"use client";

import { useEffect, useState } from "react";
import { Compass, House, Map, Waves } from "lucide-react";

const tabs = [
  { id: "inicio", label: "Início", icon: House, sections: ["inicio", "hoje"] },
  { id: "gastronomia", label: "Explorar", icon: Compass, sections: ["gastronomia", "praias", "passeios", "bem-estar", "seu-flat", "hospedagem"] },
  { id: "mare", label: "Marés", icon: Waves, sections: ["mare"] },
  { id: "mapa", label: "Mapa", icon: Map, sections: ["mapa", "roteiros", "anfitrioes", "servicos"] },
];

/** Barra inferior fixa do celular, com a seção atual destacada. */
export function MobileTabBar() {
  const [current, setCurrent] = useState("inicio");

  useEffect(() => {
    const ids = tabs.flatMap((t) => t.sections);
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting);
        if (vis[0]) setCurrent(vis[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const active = tabs.find((t) => t.sections.includes(current))?.id ?? "inicio";

  return (
    <nav aria-label="Atalhos" className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] lg:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-4 rounded-[1.4rem] border border-sea/8 bg-paper/92 p-1.5 shadow-[0_10px_30px_-12px_rgb(15_42_50/0.35)] backdrop-blur-md">
        {tabs.map(({ id, label, icon: Icon }) => {
          const on = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? "true" : undefined}
                className={`flex min-h-[3.1rem] flex-col items-center justify-center gap-1 rounded-[1rem] text-[0.7rem] font-medium transition-colors duration-300 ${
                  on ? "bg-sea text-paper" : "text-sea/70 hover:text-sea"
                }`}
              >
                <Icon aria-hidden className="size-[1.15rem]" strokeWidth={1.6} />
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
