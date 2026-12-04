"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faq } from "@/content/site";
import { Reveal } from "./Reveal";

/** Perguntas sem resposta confirmada (a === null) não aparecem no site. */
const items = faq.filter((f): f is { q: string; a: string } => Boolean(f.a));

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="perguntas" className="section-y" aria-labelledby="perguntas-titulo">
      <div className="container-x grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <h2 id="perguntas-titulo" className="text-[clamp(2.2rem,4.6vw,3.6rem)] text-sea">
            Antes de reservar
          </h2>
          <p className="mt-5 max-w-[34ch] text-ink/75">As dúvidas mais comuns sobre a hospedagem, respondidas com o que está confirmado.</p>
        </Reveal>

        <div className="md:col-span-7 md:col-start-6">
          <ul className="border-t border-sea/15">
            {items.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-b border-sea/15">
                  <h3 className="font-sans text-base tracking-normal">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-6 py-6 text-left font-serif text-[1.3rem] leading-snug text-sea md:text-[1.45rem]"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      id={`faq-btn-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      {f.q}
                      <Plus
                        aria-hidden
                        strokeWidth={1.5}
                        className={`size-5 shrink-0 text-leaf transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[58ch] pb-7 text-ink/80">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
