"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { anfitrioes } from "@/content/guia";

export const desktopNav = [
  { href: "#hoje", label: "Hoje" },
  { href: "#mare", label: "Marés" },
  { href: "#gastronomia", label: "Gastronomia" },
  { href: "#praias", label: "Praias" },
  { href: "#passeios", label: "Passeios" },
  { href: "#bem-estar", label: "Bem-estar" },
  { href: "#hospedagem", label: "Wi-Fi" },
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
          <ul className="flex items-center gap-6 xl:gap-7">
            {desktopNav.map((i) => (
              <li key={i.href}>
                <a href={i.href} className="whitespace-nowrap text-[0.86rem] font-medium opacity-80 transition-opacity hover:opacity-100">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-4">
          <a
            href={`https://wa.me/${anfitrioes.whatsapp}?text=${encodeURIComponent(anfitrioes.mensagem)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[0.84rem] font-medium transition-colors ${solid ? "bg-sea text-paper hover:bg-sea-ink" : "bg-paper/15 backdrop-blur-sm hover:bg-paper/25"}`}
          >
            <MessageCircle aria-hidden className="size-4" strokeWidth={1.7} />
            <span className="hidden sm:inline">Falar com os anfitriões</span>
            <span className="sm:hidden">Anfitriões</span>
            <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
          </a>
          <a href="/" aria-label="Voltar ao site do flat" className="hidden min-h-11 items-center gap-2 text-[0.86rem] font-medium opacity-80 transition-opacity hover:opacity-100 md:inline-flex">
            <ArrowLeft aria-hidden className="size-4" strokeWidth={1.7} />
            Site
          </a>
        </div>
      </div>
    </header>
  );
}
