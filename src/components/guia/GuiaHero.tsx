"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Armchair, Compass, Map, ShoppingBasket, Utensils, Waves, CalendarDays } from "lucide-react";
import { guidePhotos } from "@/content/guia";
import { GuideImg, PhotoCredit } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

export const shortcuts = [
  { href: "#comer", label: "Onde comer", icon: Utensils },
  { href: "#praias", label: "Praias", icon: Waves },
  { href: "#passeios", label: "Passeios e experiências", icon: Compass },
  { href: "#mare", label: "Tábua de maré", icon: CalendarDays },
  { href: "#conveniencias", label: "Conveniências", icon: ShoppingBasket },
  { href: "#seu-flat", label: "Seu flat", icon: Armchair },
  { href: "#mapa", label: "Mapa da região", icon: Map },
];

export function GuiaHero() {
  const reduce = useReducedMotion();
  const line = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });
  const photo = guidePhotos.cupe;

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-sea text-paper">
      <div className="absolute inset-0 -z-10">
        <motion.div className="h-full w-full" initial={reduce ? false : { scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.8, ease }}>
          <GuideImg photo={photo} sizes="100vw" priority className="h-full w-full object-cover object-[50%_70%]" />
        </motion.div>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(15_42_50/0.55)_0%,rgb(15_42_50/0.12)_30%,rgb(15_42_50/0.35)_60%,rgb(15_42_50/0.92)_100%)]" />

      <div className="container-x flex min-h-[88svh] flex-col justify-end pb-10 pt-32 md:min-h-[92svh] md:pb-14">
        <motion.p {...line(0.25)} className="mb-5 text-[0.78rem] font-semibold tracking-[0.22em] text-paper/85">
          GUIA DIGITAL · MURO ALTO
        </motion.p>
        <h1 className="max-w-[15ch] text-[clamp(2.6rem,7.4vw,6.2rem)] font-[340] leading-[0.98]">
          <motion.span {...line(0.35)} className="block">O melhor da sua estadia</motion.span>
          <motion.span {...line(0.45)} className="block">começa aqui.</motion.span>
        </h1>
        <motion.p {...line(0.6)} className="mt-6 max-w-[44ch] text-[1.05rem] leading-relaxed text-paper/88 md:text-[1.15rem]">
          Descubra sabores, praias e experiências especiais que selecionamos para você aproveitar cada momento em Muro Alto.
        </motion.p>

        <motion.nav {...line(0.75)} aria-label="Atalhos do guia" className="mt-10">
          <ul className="-mx-1 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {shortcuts.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  className="group flex h-full min-h-[4.25rem] items-center gap-3 rounded-2xl border border-paper/20 bg-paper/10 px-4 py-3 text-[0.92rem] font-medium leading-snug backdrop-blur-md transition-colors duration-300 hover:border-paper/45 hover:bg-paper/18 lg:flex-col lg:items-start lg:gap-2"
                >
                  <Icon aria-hidden className="size-5 shrink-0 text-sand transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.6} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      </div>
      <PhotoCredit photo={photo} />
    </section>
  );
}
