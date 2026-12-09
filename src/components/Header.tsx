"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { contactHref, hasWhatsApp } from "@/lib/contact";

const links = [
  { href: "#o-flat", label: "O flat" },
  { href: "#galeria", label: "Galeria" },
  { href: "#makia", label: "Makia Beach" },
  { href: "#localizacao", label: "Localização" },
  { href: "#perguntas", label: "Perguntas" },
  { href: "/guia/", label: "Guia" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
        solid ? "bg-paper/92 text-sea shadow-[0_1px_0_rgb(23_60_71/0.08)] backdrop-blur-md" : "text-paper"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <a href="#inicio" className="flex items-baseline gap-2 font-serif text-[1.35rem] leading-none tracking-tight" onClick={() => setOpen(false)}>
          Flat do Mar
          <span className={`hidden font-sans text-xs font-medium tracking-wide sm:inline ${solid ? "text-ink-soft" : "text-paper/75"}`}>
            Makia Beach
          </span>
        </a>

        <nav aria-label="Seções" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="whitespace-nowrap text-[0.92rem] font-medium opacity-85 transition-opacity hover:opacity-100">
              {l.label}
            </a>
          ))}
          <a
            href={contactHref()}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn min-h-10 px-5 py-2 text-[0.9rem] ${solid ? "btn-sea" : "btn-ghost-light"}`}
          >
            {hasWhatsApp ? "Reservar" : "Ver no Airbnb"}
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X strokeWidth={1.6} /> : <Menu strokeWidth={1.6} />}
        </button>
      </div>

    </header>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label="Menu"
            className="fixed inset-x-0 top-16 bottom-0 z-[49] bg-paper text-sea lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container-x flex flex-col pt-6">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-sea/10"
                >
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-serif text-[2rem] leading-tight">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
