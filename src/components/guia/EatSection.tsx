import { Coffee, ExternalLink, MapPin, Phone, TriangleAlert, Utensils } from "lucide-react";
import { onze, restaurants, type Restaurant } from "@/content/guia";
import { DistanceTag, MapsButton, SectionHead, WhatsAppButton, mapsSearch } from "./ui";
import { Reveal } from "../Reveal";

export function EatSection() {
  return (
    <section id="comer" aria-labelledby="comer-titulo" className="section-y bg-sand/45">
      <div className="container-x">
        <SectionHead id="comer-titulo" kicker="Onde comer" title="Sabores a poucos passos." intro="Do café da manhã dentro do condomínio aos restaurantes que ficam a uma caminhada curta do Makia." />

        {/* Destaque: Restaurante Onze */}
        <Reveal className="mt-12 overflow-hidden rounded-[2rem] bg-sea text-paper">
          <div className="grid md:grid-cols-12">
            <div className="relative grid min-h-[12rem] place-items-center bg-[radial-gradient(120%_90%_at_20%_10%,#2a5a66_0%,#173c47_55%,#0f2a32_100%)] p-10 md:col-span-4">
              <div className="text-center">
                <Coffee aria-hidden className="mx-auto size-12 text-sand" strokeWidth={1.3} />
                <p className="mt-4 font-serif text-[2.6rem] leading-none">Onze</p>
                <p className="mt-2 text-[0.8rem] font-semibold tracking-[0.2em] text-paper/70">RESTAURANTE · MAKIA</p>
              </div>
            </div>
            <div className="p-7 md:col-span-8 md:p-10">
              <p className="text-[0.78rem] font-semibold tracking-[0.2em] text-sand">DESTAQUE DA CASA</p>
              <h3 className="mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)]">{onze.nome}</h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-paper/75">
                <MapPin aria-hidden className="size-4" strokeWidth={1.7} /> {onze.local}
              </p>
              <p className="mt-5 max-w-[56ch] text-paper/88">{onze.descricao}</p>
              <ul className="mt-6 space-y-2 text-[0.95rem] text-paper/85">
                {onze.destaques.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sand" />
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <WhatsAppButton number={onze.whatsapp} label="Falar com o restaurante" variant="primary" message="Olá! Estou hospedado(a) no Makia e gostaria de informações sobre o café da manhã." />
                <span className="text-sm text-paper/65">WhatsApp {onze.whatsappLabel}</span>
              </div>
            </div>
          </div>
        </Reveal>

        <h3 className="mt-16 font-sans text-sm font-semibold tracking-normal text-leaf-ink">Restaurantes próximos</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((r, i) => (
            <Reveal as="li" key={r.id} delay={i * 0.05} className="h-full">
              <RestaurantCard r={r} />
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 max-w-[70ch] text-sm text-ink-soft">
          Horários, cardápios e contatos mudam com frequência e só aparecem aqui depois de confirmados com cada casa. Antes de sair, confira o horário no Google Maps ou fale direto com o restaurante.
        </p>
      </div>
    </section>
  );
}

function RestaurantCard({ r }: { r: Restaurant }) {
  const pendente = r.especialidade === null;
  return (
    <article className="flex h-full flex-col rounded-3xl bg-paper p-6 ring-1 ring-sea/8 transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgb(23_60_71/0.45)]">
      <div className="flex items-start justify-between gap-3">
        <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sand/70 text-sea">
          <Utensils aria-hidden className="size-5" strokeWidth={1.6} />
        </div>
        {r.distancia && <DistanceTag d={r.distancia} />}
      </div>
      <h4 className="mt-5 font-serif text-[1.55rem] leading-tight text-sea">{r.nome}</h4>
      <p className="mt-1 text-[0.9rem] font-medium text-leaf-ink">{r.especialidade ?? "Informações em confirmação"}</p>
      <p className="mt-3 text-[0.95rem] text-ink/75">{r.resumo}</p>

      {r.aviso && (
        <p role="note" className="mt-4 flex gap-2 rounded-2xl bg-[#f3e3c3]/70 p-3 text-[0.85rem] text-[#6b4a12]">
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.8} />
          {r.aviso}
        </p>
      )}

      <dl className="mt-4 space-y-1.5 text-[0.88rem] text-ink/75">
        {r.horario?.confirmado && (
          <div className="flex gap-2"><dt className="font-semibold text-sea">Horário:</dt><dd>{r.horario.valor}</dd></div>
        )}
      </dl>

      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {pendente ? (
          <a href={mapsSearch(r.mapsQuery)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost min-h-11 px-5 py-2.5 text-[0.9rem]">
            <MapPin aria-hidden className="size-4" strokeWidth={1.8} /> Ver no Google Maps
          </a>
        ) : (
          <MapsButton coords={r.coords} mode="walking" label="Como chegar" />
        )}
        {r.whatsapp?.confirmado && <WhatsAppButton number={r.whatsapp.valor} label="WhatsApp" className="min-h-11 px-5 py-2.5 text-[0.9rem]" />}
        {r.telefone?.confirmado && (
          <a href={`tel:+55${r.telefone.valor.replace(/\D/g, "")}`} className="btn btn-ghost min-h-11 px-5 py-2.5 text-[0.9rem]">
            <Phone aria-hidden className="size-4" strokeWidth={1.8} /> Ligar
          </a>
        )}
        {(r.cardapio || r.site) && (
          <a href={r.cardapio ?? r.site} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[0.9rem] font-medium text-sea link-underline">
            {r.cardapio ? "Cardápio" : "Site oficial"} <ExternalLink aria-hidden className="size-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}
