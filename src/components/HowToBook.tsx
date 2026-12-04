import { site, steps } from "@/content/site";
import { ContactButton } from "./ContactButton";
import { Reveal } from "./Reveal";

export function HowToBook() {
  return (
    <section id="reservar" className="section-y bg-sand" aria-labelledby="reservar-titulo">
      <div className="container-x">
        <Reveal>
          <h2 id="reservar-titulo" className="max-w-[20ch] text-[clamp(2.2rem,4.6vw,3.6rem)] text-sea">
            Seu próximo descanso está a uma mensagem de distância.
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.07} className="border-t border-sea/25 pb-8 pt-6">
              <span aria-hidden className="font-serif text-[2.6rem] font-[300] leading-none text-leaf">
                {i + 1}
              </span>
              <h3 className="mt-5 text-[1.4rem] text-sea">{s.title}</h3>
              <p className="mt-2 max-w-[30ch] text-ink/75">{s.text}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
          <ContactButton label="Consultar pelo WhatsApp" />
          <p className="text-ink/75">
            Prefere reservar por uma plataforma? O flat também está no{" "}
            <a href={site.airbnbUrl} target="_blank" rel="noopener noreferrer" className="link-underline font-medium text-sea">Airbnb</a>{" "}
            e no{" "}
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="link-underline font-medium text-sea">Booking.com</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
