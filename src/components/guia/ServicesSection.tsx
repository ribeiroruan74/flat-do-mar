import { Phone } from "lucide-react";
import { emergencyNumbers, services } from "@/content/guia";
import { DistanceTag, MapsButton } from "./ui";
import { Reveal } from "../Reveal";

export function ServicesSection() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="pb-24 pt-4 md:pb-32">
      <div className="container-x">
        <Reveal className="rounded-[1.75rem] border border-sea/10 p-7 md:p-10">
          <h2 id="servicos-titulo" className="font-serif text-[1.7rem] text-sea">Serviços essenciais</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.id}>
                <h3 className="font-medium text-sea">{s.nome}</h3>
                <p className="mt-1 text-[0.92rem] text-ink/70">{s.resumo}</p>
                {s.distancia && <p className="mt-2"><DistanceTag d={s.distancia} /></p>}
                <div className="mt-4"><MapsButton coords={s.coords} mode={s.distancia?.modo === "a-pe" ? "walking" : "driving"} /></div>
              </div>
            ))}
            <div>
              <h3 className="font-medium text-sea">Emergências</h3>
              <ul className="mt-2 space-y-1">
                {emergencyNumbers.map((e) => (
                  <li key={e.n}>
                    <a href={`tel:${e.n}`} className="flex min-h-11 items-center justify-between border-b border-sea/8 text-[0.95rem]">
                      <span className="text-ink/75">{e.t}</span>
                      <span className="inline-flex items-center gap-2 font-serif text-xl text-sea"><Phone aria-hidden className="size-3.5" />{e.n}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[0.85rem] text-ink-soft">Transporte: carro, táxi ou aplicativos. O tempo de espera pode variar — peça com antecedência.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
