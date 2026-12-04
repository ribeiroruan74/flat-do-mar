import { photos } from "@/content/site";
import { ContactButton } from "./ContactButton";
import { Img } from "./Img";
import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-sea text-paper" aria-labelledby="cta-titulo">
      <Img photo={photos.entrada} sizes="100vw" className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_center]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(15_42_50/0.82)_0%,rgb(15_42_50/0.55)_55%,rgb(15_42_50/0.25)_100%)]" />
      <div className="container-x py-[clamp(7rem,16vw,12rem)]">
        <Reveal>
          <h2 id="cta-titulo" className="max-w-[14ch] text-[clamp(2.6rem,6.4vw,5.2rem)] font-[340]">
            Um lugar para desacelerar e aproveitar.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-[40ch] text-paper/85">Conte as datas e quantas pessoas vêm com você. A gente responde com a disponibilidade.</p>
          <ContactButton label="Fale conosco pelo WhatsApp" fallbackLabel="Ver disponibilidade no Airbnb" variant="primary" className="mt-9" />
        </Reveal>
      </div>
    </section>
  );
}
