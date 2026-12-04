"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Baby, Coffee, Dumbbell, Goal, Sunset, Waves, type LucideIcon } from "lucide-react";
import { makia, photos } from "@/content/site";
import { Img } from "./Img";
import { ImageReveal, Reveal } from "./Reveal";

const icons: Record<string, LucideIcon> = { waves: Waves, sunset: Sunset, coffee: Coffee, dumbbell: Dumbbell, baby: Baby, goal: Goal };

export function Makia() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["40px", "-40px"]);

  return (
    <section id="makia" className="section-y overflow-hidden bg-sea text-paper" aria-labelledby="makia-titulo">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <h2 id="makia-titulo" className="text-[clamp(2.4rem,5.4vw,4.4rem)]">
              Dias de resort, no ritmo do Makia Beach.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="max-w-[44ch] text-paper/80">{makia.intro}</p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-14 md:mt-20">
          <ImageReveal className="relative aspect-[4/3] overflow-hidden md:aspect-[16/8]">
            <motion.div style={{ y }} className="absolute inset-[-8%_0]">
              <Img photo={photos.piscina} sizes="(min-width: 1248px) 1200px, 100vw" className="h-full w-full object-cover" />
            </motion.div>
          </ImageReveal>
          <motion.figure
            style={{ y: y2 }}
            className="relative z-10 mx-auto -mt-20 w-[62%] max-w-[22rem] md:absolute md:-bottom-24 md:right-[6%] md:mt-0 md:w-[26%]"
          >
            <div className="arch aspect-[3/4] border-[6px] border-sea bg-sea-ink">
              <Img photo={photos.entrada} sizes="(min-width: 768px) 26vw, 62vw" className="h-full w-full object-cover object-left" />
            </div>
            <figcaption className="mt-3 text-center text-sm text-paper/65 md:text-left">Entrada do condomínio</figcaption>
          </motion.figure>
        </div>

        <ul className="mt-16 grid gap-x-12 md:mt-36 md:grid-cols-2 md:pr-[30%] lg:grid-cols-3 lg:pr-0">
          {makia.spaces.map((s, k) => {
            const Icon = icons[s.icon];
            return (
              <Reveal as="li" key={s.title} delay={(k % 3) * 0.06} className="flex gap-5 border-t border-paper/15 py-7">
                <Icon aria-hidden className="mt-1 size-6 shrink-0 text-sand" strokeWidth={1.4} />
                <div>
                  <h3 className="text-[1.45rem] leading-tight">{s.title}</h3>
                  <p className="mt-2 text-[0.98rem] text-paper/75">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
        <p className="mt-6 max-w-[60ch] text-sm text-paper/60">{makia.note}</p>
      </div>
    </section>
  );
}
