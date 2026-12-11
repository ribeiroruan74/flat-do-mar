"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { guidePhotos, quickInfo } from "@/content/guia";
import { GuideImg, PhotoCredit } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

export function GuiaHero() {
  const reduce = useReducedMotion();
  const line = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, delay, ease },
  });
  const photo = guidePhotos.quartoHero;

  return (
    <>
      <section id="inicio" aria-label="Boas-vindas" className="relative isolate overflow-hidden bg-sea-ink text-paper">
        <div className="absolute inset-0 -z-10">
          <motion.div className="h-full w-full" initial={reduce ? false : { scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 3, ease }}>
            <GuideImg photo={photo} sizes="100vw" priority className="h-full w-full object-cover object-[68%_50%] md:object-[50%_52%]" />
          </motion.div>
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(15_42_50/0.35)_0%,transparent_22%,rgb(15_42_50/0.12)_50%,rgb(15_42_50/0.82)_100%)]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(15_42_50/0.55)_0%,rgb(15_42_50/0.12)_50%,transparent_72%)]" />

        <div className="container-x flex min-h-[100svh] flex-col justify-end pb-28 pt-28 md:pb-24">
          <motion.p {...line(0.2)} className="text-[0.7rem] font-semibold tracking-[0.32em] text-paper [text-shadow:0_1px_12px_rgb(15_42_50/0.5)] md:text-[0.76rem]">
            FLAT DO MAR <span aria-hidden className="mx-2 opacity-60">·</span> MAKIA BEACH EXPERIENCE
          </motion.p>
          <h1 className="mt-6 max-w-[13ch] text-[clamp(2.9rem,8vw,6.8rem)] font-[320] leading-[0.96] tracking-[-0.01em]">
            <motion.span {...line(0.32)} className="block">O melhor da sua estadia</motion.span>
            <motion.span {...line(0.44)} className="block italic">começa aqui.</motion.span>
          </h1>
          <motion.p {...line(0.6)} className="mt-6 max-w-[40ch] text-[1.05rem] leading-relaxed text-paper/88 md:text-[1.15rem]">
            Praias, sabores e experiências especiais para descobrir Muro Alto e aproveitar cada momento.
          </motion.p>
          <motion.div {...line(0.75)} className="mt-9 flex flex-wrap gap-3">
            <a href="#gastronomia" className="btn btn-primary">Explorar a região</a>
            <a href="#hoje" className="btn btn-ghost-light">Planejar meu dia</a>
          </motion.div>
        </div>
        <a href="#rapido" aria-label="Rolar para baixo" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-paper/70 transition-colors hover:text-paper md:block">
          <ArrowDown className="size-5 animate-[bounce_2.4s_ease-in-out_infinite]" strokeWidth={1.4} />
        </a>
        <PhotoCredit photo={photo} className="bottom-3 right-3 hidden md:flex" />
      </section>

      {/* Informações rápidas */}
      <section id="rapido" aria-label="Informações rápidas" className="relative z-10 -mt-12 md:-mt-14">
        <div className="container-x">
          <ul className="grid overflow-hidden rounded-[1.6rem] bg-paper shadow-[0_24px_60px_-34px_rgb(15_42_50/0.45)] ring-1 ring-sea/6 sm:grid-cols-3">
            {quickInfo.map((q, i) => (
              <li key={q.k} className={`${i ? "border-t border-sea/8 sm:border-l sm:border-t-0" : ""}`}>
                <a href={q.href} className="group flex items-baseline justify-between gap-4 px-6 py-5 transition-colors hover:bg-sand/35 sm:block md:px-8 md:py-7">
                  <span>
                    <span className="block text-[0.72rem] font-semibold tracking-[0.18em] text-leaf-ink">{q.k.toUpperCase()}</span>
                    <span className="mt-1 hidden text-[0.88rem] text-ink-soft sm:block">{q.d}</span>
                  </span>
                  <span className="text-right font-serif text-[1.35rem] leading-tight text-sea sm:mt-4 sm:block sm:text-left sm:text-[1.9rem]">{q.v}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
