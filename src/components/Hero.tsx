"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { photos } from "@/content/site";
import { Img } from "./Img";
import { ContactButton } from "./ContactButton";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);

  const line = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, delay, ease },
  });

  return (
    <section id="inicio" ref={ref} className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-sea text-paper md:min-h-svh">
      {/* Fotografia: visível desde o primeiro quadro (LCP) e assentando devagar */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y }}
      >
        <motion.div
          className="h-full w-full"
          initial={reduce ? false : { scale: 1.12 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 3.2, ease }}
        >
          <Img photo={photos.piscina} sizes="100vw" priority className="h-full w-full object-cover object-[60%_center]" />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(15_42_50/0.45)_0%,rgb(15_42_50/0)_22%,rgb(15_42_50/0.1)_45%,rgb(15_42_50/0.78)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(15_42_50/0.62)_0%,rgb(15_42_50/0.35)_45%,rgb(15_42_50/0)_75%)]" />

      <div className="container-x pb-14 pt-32 md:pb-20">
        <motion.p {...line(0.35)} className="mb-6 text-[0.8rem] font-semibold tracking-[0.22em] text-paper/85">
          FLAT DO MAR · MAKIA BEACH
        </motion.p>
        <h1 className="max-w-[13ch] text-[clamp(2.9rem,8.2vw,7rem)] font-[340] leading-[0.98]">
          <motion.span {...line(0.45)} className="block">Seu próximo refúgio</motion.span>
          <motion.span {...line(0.55)} className="block">começa aqui.</motion.span>
        </h1>
        <motion.p {...line(0.75)} className="mt-6 max-w-[34ch] text-[1.08rem] leading-relaxed text-paper/88 md:text-[1.2rem]">
          Conforto, lazer e tranquilidade em Muro Alto, Pernambuco.
        </motion.p>
        <motion.div {...line(0.9)} className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ContactButton label="Consultar disponibilidade" fallbackLabel="Consultar disponibilidade" variant="primary" />
          <a href="#o-flat" className="btn btn-ghost-light">
            Conhecer o flat
          </a>
        </motion.div>
      </div>
    </section>
  );
}
