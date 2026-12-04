import { MapPin, Navigation } from "lucide-react";
import { location } from "@/content/site";
import { Reveal } from "./Reveal";

export function Location() {
  const q = encodeURIComponent(location.mapQuery);
  return (
    <section id="localizacao" className="section-y" aria-labelledby="localizacao-titulo">
      <div className="container-x grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <Reveal>
            <h2 id="localizacao-titulo" className="text-[clamp(2.2rem,4.6vw,3.6rem)] text-sea">
              Muro Alto, no litoral sul de Pernambuco.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-7 flex items-start gap-3 font-medium text-sea">
              <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-leaf" strokeWidth={1.6} />
              {location.label}
            </p>
            <p className="mt-5 max-w-[52ch] text-ink/80">{location.text}</p>

            <h3 className="mt-10 font-sans text-sm font-semibold tracking-normal text-leaf-ink">Por perto</h3>
            <ul className="mt-3 border-t border-sea/15">
              {location.nearby.map((n) => (
                <li key={n} className="border-b border-sea/15 py-3.5">{n}</li>
              ))}
            </ul>

            <h3 className="mt-10 font-sans text-sm font-semibold tracking-normal text-leaf-ink">Como chegar</h3>
            <p className="mt-3 max-w-[52ch] text-ink/80">{location.access}</p>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${q}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost mt-9"
            >
              <Navigation aria-hidden className="size-4" strokeWidth={1.8} />
              Abrir no Google Maps
            </a>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <div className="relative h-[24rem] overflow-hidden bg-sand md:h-full md:min-h-[34rem]">
            <iframe
              title="Mapa: Makia Beach Experience, Muro Alto, Ipojuca – PE"
              src={`https://www.google.com/maps?q=${q}&z=14&output=embed`}
              className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[0.95]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
