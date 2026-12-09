"use client";

import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

export const desktopNav = [
  { href: "#hoje", label: "Hoje" },
  { href: "#mare", label: "Marés" },
  { href: "#gastronomia", label: "Gastronomia" },
  { href: "#praias", label: "Praias" },
  { href: "#passeios", label: "Passeios" },
  { href: "#bem-estar", label: "Bem-estar" },
  { href: "#mapa", label: "Mapa" },
  { href: "#roteiros", label: "Roteiros" },
];

/** Cabeçalho minimalista: transparente sobre o hero, sólido ao rolar. */
export function GuiaHeader() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
        solid ? "bg-paper/90 text-sea shadow-[0_1px_0_rgb(23_60_71/0.07)] backdrop-blur-md" : "text-paper"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <a href="#inicio" className="font-serif text-[1.3rem] leading-none tracking-tight">
          Flat do Mar
        </a>
        <nav aria-label="Seções do guia" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {desktopNav.map((i) => (
              <li key={i.href}>
                <a href={i.href} className="whitespace-nowrap text-[0.86rem] font-medium opacity-80 transition-opacity hover:opacity-100">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="/" className="inline-flex min-h-11 items-center gap-2 text-[0.86rem] font-medium opacity-80 transition-opacity hover:opacity-100">
          <ArrowLeft aria-hidden className="size-4" strokeWidth={1.7} />
          <span className="hidden sm:inline">Site do flat</span>
          <span className="sm:hidden">Site</span>
        </a>
      </div>
    </header>
  );
}
