import { contactHref, hasWhatsApp } from "@/lib/contact";
import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-sea-ink text-paper/80">
      <div className="container-x grid gap-10 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-[2rem] leading-none text-paper">Flat do Mar</p>
          <p className="mt-3">{site.condoFullName}</p>
          <p>{site.region}</p>
        </div>

        <nav aria-label="Contato" className="md:col-span-3">
          <h2 className="font-sans text-sm font-semibold tracking-normal text-sand">Contato</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={contactHref()} target="_blank" rel="noopener noreferrer" className="link-underline">
                {hasWhatsApp ? "WhatsApp" : "Mensagem pelo Airbnb"}
              </a>
            </li>
            {site.instagramUrl && (
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-underline">Instagram</a>
              </li>
            )}
            <li>
              <a href="/guia/" className="link-underline">Guia do hóspede</a>
            </li>
            <li>
              <a href={site.airbnbUrl} target="_blank" rel="noopener noreferrer" className="link-underline">Anúncio no Airbnb</a>
            </li>
            <li>
              <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="link-underline">Anúncio no Booking.com</a>
            </li>
          </ul>
        </nav>

        <div className="text-sm text-paper/60 md:col-span-4">
          <p>
            Hospedagem por temporada em unidade particular dentro do {site.condoFullName}. O uso das áreas
            comuns segue o regulamento interno do condomínio.
          </p>
          <p className="mt-4">Valores e disponibilidade são confirmados no atendimento.</p>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs text-paper/50 sm:flex-row">
          <p>© {year} Flat do Mar. Todos os direitos reservados.</p>
          <p>
            Site por{" "}
            {site.studioUrl ? (
              <a href={site.studioUrl} className="link-underline" target="_blank" rel="noopener noreferrer">MODUS.WEB</a>
            ) : (
              "MODUS.WEB"
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
