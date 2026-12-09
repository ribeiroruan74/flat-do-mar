import { Car, Footprints, MessageCircle, Navigation } from "lucide-react";
import type { Distance, GuidePhoto, LatLng } from "@/content/guia";
import { fmtDistancia } from "@/lib/guia/time";
import { Reveal } from "../Reveal";

export function SectionHead({ id, kicker, title, intro, light = false }: { id: string; kicker: string; title: string; intro?: string; light?: boolean }) {
  return (
    <Reveal className="max-w-[46rem]">
      <p className={`text-[0.78rem] font-semibold tracking-[0.2em] ${light ? "text-sand" : "text-leaf-ink"}`}>{kicker.toUpperCase()}</p>
      <h2 id={id} className={`mt-4 text-[clamp(2.1rem,4.6vw,3.4rem)] ${light ? "text-paper" : "text-sea"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 max-w-[58ch] ${light ? "text-paper/80" : "text-ink/75"}`}>{intro}</p>}
    </Reveal>
  );
}

export function GuideImg({ photo, sizes, className = "", priority = false }: { photo: GuidePhoto; sizes: string; className?: string; priority?: boolean }) {
  const srcSet = photo.widths.map((w) => `/images/${photo.src}-${w}.webp ${w}w`).join(", ");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${photo.src}-800.webp`}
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

/** Crédito discreto sobre a foto (licença exige atribuição) */
export function PhotoCredit({ photo, className = "" }: { photo: GuidePhoto; className?: string }) {
  return (
    <a
      href={photo.credit.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`absolute bottom-2 right-2 rounded-full bg-sea-ink/55 px-2 py-0.5 text-[0.66rem] text-paper/85 backdrop-blur-sm transition-colors hover:bg-sea-ink/80 ${className}`}
    >
      Foto: {photo.credit.author} · {photo.credit.license}
    </a>
  );
}

export function mapsDirections(coords: LatLng, mode: "walking" | "driving" = "driving") {
  return `https://www.google.com/maps/dir/?api=1&destination=${coords[0]},${coords[1]}&travelmode=${mode}`;
}
export function mapsSearch(q: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function MapsButton({ coords, query, label = "Como chegar", mode, variant = "ghost" }: { coords?: LatLng; query?: string; label?: string; mode?: "walking" | "driving"; variant?: "ghost" | "sea" | "ghost-light" }) {
  const href = coords ? mapsDirections(coords, mode) : mapsSearch(query ?? "");
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn btn-${variant} min-h-11 px-5 py-2.5 text-[0.9rem]`}>
      <Navigation aria-hidden className="size-4" strokeWidth={1.8} />
      {label}
      <span className="sr-only"> no Google Maps (abre em nova aba)</span>
    </a>
  );
}

export function WhatsAppButton({ number, label, message, variant = "sea", className = "" }: { number: string; label: string; message?: string; variant?: "sea" | "primary" | "ghost"; className?: string }) {
  const href = `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn btn-${variant} ${className}`}>
      <MessageCircle aria-hidden className="size-[1.1rem]" strokeWidth={1.8} />
      {label}
      <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
    </a>
  );
}

export function DistanceTag({ d, light = false }: { d: Distance; light?: boolean }) {
  const Icon = d.modo === "a-pe" ? Footprints : Car;
  const texto = d.faixa ?? `≈ ${fmtDistancia(d.metros)}`;
  const tempo = d.modo === "a-pe" ? `${d.minutos} min a pé` : `~${d.minutos} min de carro`;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.8rem] font-medium ${light ? "bg-paper/12 text-paper" : "bg-sand/70 text-sea"}`}>
      <Icon aria-hidden className="size-3.5" strokeWidth={1.8} />
      {texto} · {tempo}
    </span>
  );
}

export function Pill({ children, tone = "sand" }: { children: React.ReactNode; tone?: "sand" | "leaf" | "warn" }) {
  const t = tone === "leaf" ? "bg-leaf/15 text-leaf-ink" : tone === "warn" ? "bg-[#f3e3c3] text-[#6b4a12]" : "bg-sand/70 text-sea";
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.8rem] font-medium ${t}`}>{children}</span>;
}
