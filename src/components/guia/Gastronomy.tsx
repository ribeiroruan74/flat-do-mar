"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarCheck, Clock, ExternalLink, MapPin, Phone, ShoppingBasket, TriangleAlert } from "lucide-react";
import { centrinho, emporio, onze, venueGroups, venues, villaMuroAlto, type Venue, type VenueGroup } from "@/content/guia";
import { DistanceTag, GuideImg, MapsButton, PhotoCredit, SectionHead, Sheet, WhatsAppButton, distanceText } from "./ui";
import { ImageReveal, Reveal } from "../Reveal";

export function Gastronomy() {
  const [group, setGroup] = useState<VenueGroup>("emporio");
  const [tipo, setTipo] = useState<string | null>(null);
  const [open, setOpen] = useState<Venue | null>(null);

  const list = useMemo(
    () =>
      venues
        .filter((v) => v.grupo === group && v.status !== "fechado" && (!tipo || v.tipo === tipo))
        .sort((a, b) => Number(a.status === "nao-confirmado") - Number(b.status === "nao-confirmado")),
    [group, tipo],
  );
  const tipos = useMemo(() => [...new Set(venues.filter((v) => v.grupo === group && v.status !== "fechado").map((v) => v.tipo))], [group]);
  const g = venueGroups.find((x) => x.id === group)!;

  return (
    <section id="gastronomia" aria-labelledby="gastro-titulo" className="section-y">
      <div className="container-x">
        <SectionHead id="gastro-titulo" kicker="Onde comer" title="Sabores a poucos passos." intro="Do café da manhã no condomínio aos restaurantes da Vila de Porto de Galinhas — separados por distância." />

        {/* Foto editorial + Onze */}
        <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-12">
          <ImageReveal className="relative min-h-[20rem] overflow-hidden rounded-[1.75rem] lg:col-span-6">
            <GuideImg photo={onze.foto} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover object-[50%_60%]" />
          </ImageReveal>
          <Reveal className="flex flex-col justify-between rounded-[1.75rem] bg-sea p-7 text-paper md:p-10 lg:col-span-6">
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-sand">NO CONDOMÍNIO</p>
              <h3 className="mt-4 text-[clamp(2rem,3.6vw,2.8rem)] font-[340] leading-tight">{onze.nome}</h3>
              <p className="mt-1 text-[0.9rem] text-paper/65">{onze.local}</p>
              <p className="mt-5 text-paper/85">{onze.descricao}</p>
              <ul className="mt-5 space-y-1.5 text-[0.9rem] text-paper/75">
                {onze.destaques.map((d) => (
                  <li key={d} className="flex gap-2.5"><span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-sand" />{d}</li>
                ))}
              </ul>
            </div>
            <div className="mt-8">
              <WhatsAppButton number={onze.whatsapp} label="Falar com o restaurante" variant="primary" message="Olá! Estou hospedado(a) no Makia e gostaria de informações sobre o café da manhã." />
              <p className="mt-3 text-xs text-paper/55">WhatsApp {onze.whatsappLabel}</p>
            </div>
          </Reveal>
        </div>

        {/* Abas por distância */}
        <div className="mt-20">
          <div role="tablist" aria-label="Onde comer, por região" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
            {venueGroups.map((x) => (
              <button
                key={x.id}
                role="tab"
                id={`gtab-${x.id}`}
                aria-selected={group === x.id}
                aria-controls="gastro-painel"
                onClick={() => {
                  setGroup(x.id);
                  setTipo(null);
                }}
                className={`shrink-0 rounded-full px-5 py-3 text-[0.9rem] font-medium transition-colors duration-300 ${group === x.id ? "bg-sea text-paper" : "bg-sand/55 text-sea hover:bg-sand"}`}
              >
                {x.label}
              </button>
            ))}
          </div>

          <div id="gastro-painel" role="tabpanel" aria-labelledby={`gtab-${group}`} className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div key={group} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h3 className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] text-sea">{g.titulo}</h3>
                    <p className="mt-1 text-ink-soft">{g.intro}</p>
                  </div>
                  {tipos.length > 1 && (
                    <div role="group" aria-label="Filtrar por tipo" className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 md:mx-0 md:px-0">
                      <TipoChip on={!tipo} onClick={() => setTipo(null)}>Todos</TipoChip>
                      {tipos.map((t) => (
                        <TipoChip key={t} on={tipo === t} onClick={() => setTipo(t)}>{t}</TipoChip>
                      ))}
                    </div>
                  )}
                </div>

                {group === "emporio" && <EmporioCard />}
                {group === "villa" && <VillaBlock />}
                {group === "centrinho" && <CentrinhoBlock />}

                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((v) => (
                    <li key={v.id}>
                      <VenueCard v={v} onOpen={() => setOpen(v)} />
                    </li>
                  ))}
                </ul>
                {group === "emporio" &&
                  emporio.avisos.map((a) => (
                    <p key={a} className="mt-4 flex items-center gap-2 text-[0.85rem] text-ink-soft">
                      <TriangleAlert aria-hidden className="size-3.5 text-[#9a6b1c]" strokeWidth={1.8} /> {a}
                    </p>
                  ))}
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-6 max-w-[70ch] text-xs text-ink-soft">
            Horários e contatos de terceiros só aparecem depois de confirmados com cada casa. Antes de sair, confira no Google Maps ou fale com o restaurante.
          </p>
        </div>
      </div>

      <Sheet open={!!open} onClose={() => setOpen(null)} title={open?.nome ?? ""}>
        {open && <VenueDetail v={open} />}
      </Sheet>
    </section>
  );
}

function TipoChip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`min-h-10 shrink-0 rounded-full px-3.5 text-[0.8rem] font-medium transition-colors ${on ? "bg-sea/90 text-paper" : "text-sea ring-1 ring-sea/15 hover:ring-sea/35"}`}>
      {children}
    </button>
  );
}

function VenueCard({ v, onOpen }: { v: Venue; onOpen: () => void }) {
  const consultar = v.status === "nao-confirmado";
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group flex h-full w-full flex-col rounded-[1.4rem] border border-sea/10 bg-paper p-6 text-left transition-[border-color,background-color] duration-300 hover:border-sea/30 hover:bg-white ${consultar ? "bg-sand/25" : ""}`}
    >
      <span className="flex w-full items-start justify-between gap-3">
        <span className="text-[0.7rem] font-semibold tracking-[0.18em] text-leaf-ink">{v.tipo.toUpperCase()}</span>
        <ArrowUpRight aria-hidden className="size-4 shrink-0 text-sea/40 transition-colors group-hover:text-sea" strokeWidth={1.6} />
      </span>
      <span className="mt-4 font-serif text-[1.5rem] leading-tight text-sea">{v.nome}</span>
      <span className="mt-2 line-clamp-2 text-[0.92rem] text-ink/70">{v.resumo}</span>
      <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
        {v.selo && (
          <span className={`rounded-full px-2.5 py-1 text-[0.74rem] font-medium ${consultar ? "bg-[#f3e3c3]/80 text-[#6b4a12]" : "bg-leaf/15 text-leaf-ink"}`}>{v.selo}</span>
        )}
        {v.distancia && <DistanceTag d={v.distancia} />}
      </span>
    </button>
  );
}

function VenueDetail({ v }: { v: Venue }) {
  return (
    <div>
      <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-leaf-ink">{v.tipo.toUpperCase()}</p>
      <p className="mt-3 text-ink/80">{v.resumo}</p>
      {v.aviso && (
        <p role="note" className="mt-4 flex gap-2 rounded-2xl bg-[#f3e3c3]/70 p-3.5 text-[0.88rem] text-[#6b4a12]">
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.8} />
          {v.aviso}
        </p>
      )}
      <dl className="mt-5 divide-y divide-sea/8 border-y border-sea/8 text-[0.92rem]">
        <Row icon={<MapPin className="size-4" />} k="Onde fica" v={v.local} />
        {v.distancia && <Row icon={null} k="Distância do Makia" v={distanceText(v.distancia)} />}
        {v.horario?.confirmado && <Row icon={<Clock className="size-4" />} k="Horário" v={v.horario.valor} />}
        {v.telefone?.confirmado && <Row icon={<Phone className="size-4" />} k="Telefone" v={v.telefone.valor} />}
      </dl>
      {!v.horario?.confirmado && <p className="mt-3 text-xs text-ink-soft">Horário ainda não confirmado — consulte antes de ir.</p>}
      <div className="mt-6 flex flex-wrap gap-2">
        {v.reserva && (
          <a href={v.reserva} target="_blank" rel="noopener noreferrer" className="btn btn-sea min-h-11 px-5 py-2.5 text-[0.88rem]">
            <CalendarCheck aria-hidden className="size-4" strokeWidth={1.7} /> Reservar
          </a>
        )}
        {v.whatsapp?.confirmado && (
          <WhatsAppButton
            number={v.whatsapp.valor}
            label={v.status === "nao-confirmado" ? "Consultar pelo WhatsApp" : "WhatsApp"}
            message={`Olá! Estou hospedado no Makia, em Muro Alto, e gostaria de uma informação sobre o ${v.nome}.`}
            variant={v.reserva ? "ghost" : "sea"}
            className="min-h-11 px-5 py-2.5 text-[0.88rem]"
          />
        )}
        <MapsButton coords={v.coords} mode={v.distancia?.modo === "a-pe" ? "walking" : "driving"} label="Abrir rota" variant="ghost" />
        {v.telefone?.confirmado && (
          <a href={`tel:+55${v.telefone.valor.replace(/\D/g, "")}`} className="btn btn-ghost min-h-11 px-5 py-2.5 text-[0.88rem]">
            <Phone aria-hidden className="size-4" strokeWidth={1.7} /> Ligar
          </a>
        )}
        {(v.cardapio || v.site) && (
          <a href={v.cardapio ?? v.site} target="_blank" rel="noopener noreferrer" className="btn btn-ghost min-h-11 px-5 py-2.5 text-[0.88rem]">
            {v.cardapio ? "Cardápio" : "Site oficial"} <ExternalLink aria-hidden className="size-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

function Row({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <div className="flex items-start justify-between gap-6 py-3">
      <dt className="flex items-center gap-2 text-ink-soft">{icon && <span aria-hidden className="text-leaf-ink">{icon}</span>}{k}</dt>
      <dd className="text-right font-medium text-sea">{v}</dd>
    </div>
  );
}

function EmporioCard() {
  return (
    <div className="mt-6 grid gap-6 rounded-[1.6rem] bg-sand/55 p-7 md:grid-cols-12 md:p-9">
      <div className="md:col-span-6">
        <span className="grid size-11 place-items-center rounded-full bg-sea text-paper"><ShoppingBasket aria-hidden className="size-5" strokeWidth={1.5} /></span>
        <h4 className="mt-5 font-serif text-[1.9rem] leading-tight text-sea">{emporio.nome}</h4>
        <p className="mt-1"><DistanceTag d={emporio.distancia} /></p>
        <p className="mt-4 max-w-[46ch] text-ink/75">{emporio.resumo}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <a href={emporio.url} target="_blank" rel="noopener noreferrer" className="btn btn-sea">
            Fazer minhas compras <ExternalLink aria-hidden className="size-4" strokeWidth={1.7} />
            <span className="sr-only"> no site do Empório (abre em nova aba)</span>
          </a>
          <WhatsAppButton number={emporio.whatsapp} label="Loja online" variant="ghost" message="Olá! Estou hospedado no Makia e gostaria de fazer um pedido na loja online." className="min-h-11 px-5 py-2.5 text-[0.88rem]" />
          <MapsButton coords={emporio.coords} mode="walking" />
        </div>
      </div>
      <div className="md:col-span-6">
        <ul className="flex flex-wrap gap-2">
          {emporio.produtos.map((p) => (
            <li key={p} className="rounded-full bg-paper px-3.5 py-2 text-[0.85rem] text-sea">{p}</li>
          ))}
        </ul>
        <p className="mt-5 text-[0.9rem] text-sea/80">{emporio.extras}</p>
        <p className="mt-2 text-[0.82rem] text-ink-soft">WhatsApp da loja online: {emporio.whatsappLabel}. {emporio.nota}</p>
      </div>
    </div>
  );
}

function VillaBlock() {
  const v = villaMuroAlto;
  const prog = v.programacao.filter((p) => p.confirmado);
  return (
    <div className="mt-6 grid gap-6 rounded-[1.6rem] bg-sea p-7 text-paper md:grid-cols-12 md:p-9">
      <div className="md:col-span-7">
        <p className="text-[0.72rem] font-semibold tracking-[0.22em] text-sand">VILLA MURO ALTO</p>
        <p className="mt-4 max-w-[46ch] text-paper/85">{v.resumo}</p>
        <p className="mt-3"><DistanceTag d={v.distancia} light /></p>
        {prog.length > 0 && (
          <ul className="mt-5 space-y-1.5 text-paper/85">
            {prog.map((p) => <li key={p.valor}>{p.valor}</li>)}
          </ul>
        )}
      </div>
      <div className="flex items-end md:col-span-5 md:justify-end">
        <MapsButton coords={v.coords} variant="ghost-light" />
      </div>
    </div>
  );
}

function CentrinhoBlock() {
  const c = centrinho;
  return (
    <div className="mt-6 overflow-hidden rounded-[1.6rem] bg-sea-ink text-paper">
      <div className="relative h-[16rem] md:h-[22rem]">
        <GuideImg photo={c.foto} sizes="100vw" className="h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(15_42_50/0.92)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
          <h4 className="max-w-[18ch] font-serif text-[clamp(1.9rem,4vw,3rem)] font-[340] leading-tight">{c.titulo}</h4>
        </div>
        <PhotoCredit photo={c.foto} className="right-3 top-3" />
      </div>
      <div className="grid gap-8 p-7 md:grid-cols-12 md:p-10">
        <div className="md:col-span-4">
          <p className="text-paper/80">{c.resumo}</p>
          <p className="mt-4"><DistanceTag d={c.distancia} light /></p>
          <div className="mt-6"><MapsButton coords={c.coords} variant="ghost-light" /></div>
        </div>
        <div className="grid gap-6 sm:grid-cols-3 md:col-span-8">
          {c.colunas.map((col) => (
            <div key={col.t}>
              <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-sand">{col.t.toUpperCase()}</p>
              <ul className="mt-3 space-y-1.5 text-[0.92rem] text-paper/80">
                {col.itens.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
