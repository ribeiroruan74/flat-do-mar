"use client";

import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

export function GuiaHeader() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
        solid ? "bg-paper/92 text-sea shadow-[0_1px_0_rgb(23_60_71/0.08)] backdrop-blur-md" : "text-paper"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <a href="/" className="flex items-baseline gap-2 font-serif text-[1.35rem] leading-none tracking-tight">
          Flat do Mar
          <span className={`font-sans text-xs font-medium tracking-wide ${solid ? "text-ink-soft" : "text-paper/75"}`}>Guia do hóspede</span>
        </a>
        <a href="/" className="inline-flex min-h-11 items-center gap-2 text-[0.9rem] font-medium opacity-85 transition-opacity hover:opacity-100">
          <ArrowLeft aria-hidden className="size-4" strokeWidth={1.8} />
          <span className="hidden sm:inline">Voltar ao site</span>
          <span className="sm:hidden">Site</span>
        </a>
      </div>
    </header>
  );
}
