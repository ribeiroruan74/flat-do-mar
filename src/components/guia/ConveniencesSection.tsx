import { ExternalLink, Phone, Pill, ShoppingBasket, Siren } from "lucide-react";
import { emergencyNumbers, emporio, services } from "@/content/guia";
import { DistanceTag, MapsButton, SectionHead } from "./ui";
import { Reveal } from "../Reveal";

export function ConveniencesSection() {
  return (
    <section id="conveniencias" aria-labelledby="conv-titulo" className="section-y">
      <div className="container-x">
        <SectionHead id="conv-titulo" kicker="Conveniências" title="Tudo à mão, sem complicação." />

        <Reveal className="mt-12 grid gap-8 rounded-[2rem] bg-sand/55 p-7 md:grid-cols-12 md:p-10">
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-sea text-paper"><ShoppingBasket aria-hidden className="size-5" strokeWidth={1.6} /></span>
              <DistanceTag d={emporio.distancia} />
            </div>
            <h3 className="mt-5 text-[clamp(1.9rem,3.4vw,2.6rem)] text-sea">{emporio.nome}</h3>
            <p className="mt-3 max-w-[52ch] text-ink/80">{emporio.resumo}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={emporio.url} target="_blank" rel="noopener noreferrer" className="btn btn-sea">
                Fazer minhas compras <ExternalLink aria-hidden className="size-4" strokeWidth={1.8} />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              <MapsButton coords={emporio.coords} mode="walking" />
            </div>
          </div>
          <div className="md:col-span-5">
            <h4 className="font-sans text-sm font-semibold tracking-normal text-leaf-ink">Você encontra</h4>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {emporio.produtos.map((p) => (
                <li key={p} className="rounded-xl bg-paper px-3.5 py-2.5 text-[0.9rem] text-sea">{p}</li>
              ))}
            </ul>
            <p className="mt-4 text-[0.92rem] text-sea">
              <strong>Compra online, entrega e retirada</strong> — veja as condições no site do Empório.
            </p>
          </div>
        </Reveal>

        <h3 className="mt-16 font-sans text-sm font-semibold tracking-normal text-leaf-ink">Serviços essenciais</h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {services.map((s) => (
            <Reveal as="li" key={s.id} className="flex flex-col rounded-3xl bg-paper p-6 ring-1 ring-sea/8">
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-sand/70 text-sea">
                  {s.id === "farmacia" ? <Pill aria-hidden className="size-5" strokeWidth={1.6} /> : <Siren aria-hidden className="size-5" strokeWidth={1.6} />}
                </span>
                {s.distancia && <DistanceTag d={s.distancia} />}
              </div>
              <h4 className="mt-4 font-serif text-xl text-sea">{s.nome}</h4>
              <p className="mt-2 text-[0.92rem] text-ink/75">{s.resumo}</p>
              <div className="mt-auto pt-5"><MapsButton coords={s.coords} mode={s.distancia?.modo === "a-pe" ? "walking" : "driving"} /></div>
            </Reveal>
          ))}
          <Reveal as="li" className="rounded-3xl bg-sea p-6 text-paper">
            <h4 className="font-sans text-sm font-semibold tracking-normal text-sand">Emergências</h4>
            <ul className="mt-4 space-y-2">
              {emergencyNumbers.map((e) => (
                <li key={e.n}>
                  <a href={`tel:${e.n}`} className="flex items-center justify-between rounded-xl bg-paper/8 px-4 py-3 transition-colors hover:bg-paper/14">
                    <span>{e.t}</span>
                    <span className="inline-flex items-center gap-2 font-serif text-2xl"><Phone aria-hidden className="size-4" />{e.n}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.88rem] text-paper/75">Transporte: carro, táxi ou aplicativos de mobilidade. O tempo de espera pode variar — se tiver horário marcado, peça com antecedência.</p>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
