import { anfitrioes, guidePhotos } from "@/content/guia";
import { GuideImg, WhatsAppButton } from "./ui";
import { Reveal } from "../Reveal";

/** Contato direto com os anfitriões (WhatsApp com mensagem pronta). */
export function HostContact() {
  return (
    <section id="anfitrioes" aria-labelledby="anfitrioes-titulo" className="pb-10 pt-24 md:pt-32">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-sea-ink text-paper">
          <div className="absolute inset-0">
            <GuideImg photo={guidePhotos.placa} sizes="100vw" className="h-full w-full object-cover opacity-35" />
          </div>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgb(15_42_50/0.95)_0%,rgb(15_42_50/0.7)_60%,rgb(15_42_50/0.4)_100%)]" />
          <div className="relative grid gap-8 p-8 md:grid-cols-12 md:items-end md:p-14">
            <div className="md:col-span-8">
              <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-sand">CONCIERGE</p>
              <h2 id="anfitrioes-titulo" className="mt-4 text-[clamp(2.1rem,4.4vw,3.3rem)] font-[320] leading-[1.04]">Precisa de algo? Fale com os anfitriões.</h2>
              <p className="mt-4 max-w-[48ch] text-paper/80">Dúvidas, pedidos ou informações sobre o flat e os serviços do condomínio — respondemos pelo WhatsApp.</p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <WhatsAppButton number={anfitrioes.whatsapp} label="Falar com os anfitriões" message={anfitrioes.mensagem} variant="primary" />
              <p className="mt-3 text-xs text-paper/60">WhatsApp {anfitrioes.whatsappLabel}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
