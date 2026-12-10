"use client";

import { useState } from "react";
import { Check, Copy, Wifi } from "lucide-react";
import { cuidado, wifi } from "@/content/guia";
import { Reveal } from "../Reveal";

/** Copia texto com fallback para navegadores sem Clipboard API (ou fora de HTTPS). */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function StaySection() {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  const onCopy = async () => {
    const ok = await copyText(wifi.senha);
    setState(ok ? "copied" : "error");
    window.setTimeout(() => setState("idle"), 2600);
  };

  return (
    <section id="hospedagem" aria-labelledby="hospedagem-titulo" className="section-y">
      <div className="container-x">
        <Reveal className="max-w-[44rem]">
          <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-leaf-ink">SUA HOSPEDAGEM</p>
          <h2 id="hospedagem-titulo" className="mt-4 text-[clamp(2.2rem,5vw,3.6rem)] font-[340] leading-[1.02] text-sea">
            Tudo pronto para você.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* Wi-Fi */}
          <Reveal className="rounded-[1.75rem] bg-sea p-7 text-paper md:p-10 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-paper/10">
                <Wifi aria-hidden className="size-5 text-sand" strokeWidth={1.6} />
              </span>
              <h3 className="font-serif text-[1.7rem] leading-none">Wi-Fi do Flat do Mar</h3>
            </div>
            <dl className="mt-8 divide-y divide-paper/10 border-y border-paper/10">
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-[0.78rem] font-semibold tracking-[0.18em] text-paper/60">REDE</dt>
                <dd className="font-serif text-[1.5rem]">{wifi.rede}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-[0.78rem] font-semibold tracking-[0.18em] text-paper/60">SENHA</dt>
                <dd className="select-all font-mono text-[1.3rem] tracking-wide">{wifi.senha}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={onCopy}
              className={`btn mt-8 w-full justify-center transition-colors duration-300 sm:w-auto ${state === "copied" ? "bg-leaf text-paper" : "btn-primary"}`}
            >
              {state === "copied" ? <Check aria-hidden className="size-4" strokeWidth={2} /> : <Copy aria-hidden className="size-4" strokeWidth={1.7} />}
              {state === "copied" ? "Senha copiada" : state === "error" ? "Copie a senha manualmente" : "Copiar senha"}
            </button>
            <p role="status" aria-live="polite" className="sr-only">
              {state === "copied" ? "Senha do Wi-Fi copiada." : state === "error" ? "Não foi possível copiar. Selecione a senha para copiar." : ""}
            </p>
          </Reveal>

          {/* Cuidado com o flat */}
          <Reveal delay={0.06} className="flex flex-col justify-center rounded-[1.75rem] bg-sand/55 p-7 md:p-10 lg:col-span-6">
            <h3 className="font-serif text-[clamp(1.8rem,3.2vw,2.4rem)] leading-tight text-sea">{cuidado.titulo}</h3>
            {cuidado.paragrafos.map((p) => (
              <p key={p} className="mt-4 text-[1.02rem] leading-relaxed text-ink/75">{p}</p>
            ))}
            <p className="mt-6 font-serif text-[1.15rem] italic text-sea/85">Com carinho, os anfitriões.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
