"use client";

import { useEffect, useRef } from "react";
import { Car, Footprints, MessageCircle, Navigation, X } from "lucide-react";
import type { Distance, GuidePhoto, LatLng } from "@/content/guia";
import { fmtDistancia } from "@/lib/guia/time";
import { Reveal } from "../Reveal";

/* ───────────── Tipografia de seção ───────────── */

export function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`text-[0.72rem] font-semibold tracking-[0.24em] ${light ? "text-sand" : "text-leaf-ink"}`}>{children}</p>;
}

export function SectionHead({
  id,
  kicker,
  title,
  intro,
  light = false,
  center = false,
}: {
  id: string;
  kicker: string;
  title: string;
  intro?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={`max-w-[44rem] ${center ? "mx-auto text-center" : ""}`}>
      <Kicker light={light}>{kicker.toUpperCase()}</Kicker>
      <h2 id={id} className={`mt-4 text-[clamp(2.2rem,5vw,3.6rem)] font-[340] leading-[1.02] ${light ? "text-paper" : "text-sea"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 max-w-[52ch] text-[1.02rem] leading-relaxed ${center ? "mx-auto" : ""} ${light ? "text-paper/78" : "text-ink/70"}`}>{intro}</p>}
    </Reveal>
  );
}

/* ───────────── Imagens ───────────── */

export function GuideImg({ photo, sizes, className = "", priority = false }: { photo: GuidePhoto; sizes: string; className?: string; priority?: boolean }) {
  const srcSet = photo.widths.map((w) => `/images/${photo.src}-${w}.webp ${w}w`).join(", ");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${photo.src}-${photo.widths[0]}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}

/** Crédito discreto (licenças livres exigem atribuição) e aviso de imagem ilustrativa. */
export function PhotoCredit({ photo, className = "bottom-2.5 right-2.5" }: { photo: GuidePhoto; className?: string }) {
  if (!photo.credit && !photo.ilustrativa) return null;
  return (
    <span className={`absolute z-[1] flex items-center gap-1.5 text-[0.64rem] ${className}`}>
      {photo.ilustrativa && <span className="rounded-full bg-sea-ink/60 px-2 py-0.5 text-paper/90 backdrop-blur-sm">Imagem ilustrativa</span>}
      {photo.credit && (
        <a href={photo.credit.url} target="_blank" rel="noopener noreferrer" className="rounded-full bg-sea-ink/45 px-2 py-0.5 text-paper/80 backdrop-blur-sm transition-colors hover:bg-sea-ink/75">
          {photo.credit.author} · {photo.credit.license}
        </a>
      )}
    </span>
  );
}

/* ───────────── Links ───────────── */

export function mapsDirections(coords: LatLng, mode: "walking" | "driving" = "driving") {
  return `https://www.google.com/maps/dir/?api=1&destination=${coords[0]},${coords[1]}&travelmode=${mode}`;
}
export function mapsSearch(q: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function MapsButton({
  coords,
  label = "Como chegar",
  mode,
  variant = "ghost",
  small = true,
}: {
  coords: LatLng;
  label?: string;
  mode?: "walking" | "driving";
  variant?: "ghost" | "sea" | "ghost-light" | "primary";
  small?: boolean;
}) {
  return (
    <a href={mapsDirections(coords, mode)} target="_blank" rel="noopener noreferrer" className={`btn btn-${variant} ${small ? "min-h-11 px-5 py-2.5 text-[0.88rem]" : ""}`}>
      <Navigation aria-hidden className="size-4" strokeWidth={1.7} />
      {label}
      <span className="sr-only"> no Google Maps (abre em nova aba)</span>
    </a>
  );
}

export function WhatsAppButton({ number, label, message, variant = "sea", className = "" }: { number: string; label: string; message?: string; variant?: "sea" | "primary" | "ghost"; className?: string }) {
  const href = `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn btn-${variant} ${className}`}>
      <MessageCircle aria-hidden className="size-[1.05rem]" strokeWidth={1.7} />
      {label}
      <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
    </a>
  );
}

export function distanceText(d: Distance) {
  const texto = d.faixa ?? `≈ ${fmtDistancia(d.metros)}`;
  const tempo = d.modo === "a-pe" ? `${d.minutos} min a pé` : `~${d.minutos} min de carro`;
  return `${texto} · ${tempo}`;
}

export function DistanceTag({ d, light = false }: { d: Distance; light?: boolean }) {
  const Icon = d.modo === "a-pe" ? Footprints : Car;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[0.82rem] ${light ? "text-paper/80" : "text-ink-soft"}`}>
      <Icon aria-hidden className="size-3.5" strokeWidth={1.7} />
      {distanceText(d)}
    </span>
  );
}

/* ───────────── Painel (modal / bottom sheet) ───────────── */

/**
 * Painel acessível baseado em <dialog>: foco preso, Esc fecha, fundo inerte.
 * No celular abre como "bottom sheet"; no desktop, centralizado.
 */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (!open && d.open) d.close();
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className="guia-sheet m-0 mt-auto max-h-[88svh] w-full max-w-none overflow-hidden rounded-t-[1.75rem] bg-paper p-0 text-ink shadow-2xl backdrop:bg-sea-ink/45 backdrop:backdrop-blur-[2px] md:m-auto md:max-w-[36rem] md:rounded-[1.75rem]"
    >
      <div className="flex max-h-[88svh] flex-col">
        <div className="relative flex items-center justify-between gap-4 border-b border-sea/8 px-6 py-4">
          <span aria-hidden className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-sea/15 md:hidden" />
          <p className="font-serif text-xl text-sea">{title}</p>
          <button type="button" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-full text-sea transition-colors hover:bg-sand/70" aria-label="Fechar">
            <X className="size-5" strokeWidth={1.6} />
          </button>
        </div>
        <div className="overflow-y-auto px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">{children}</div>
      </div>
    </dialog>
  );
}
