import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import { Footer } from "@/components/Footer";
import { GuiaDataProvider } from "@/components/guia/GuiaData";
import { GuiaHeader } from "@/components/guia/GuiaHeader";
import { MobileTabBar } from "@/components/guia/MobileTabBar";
import { GuiaHero } from "@/components/guia/GuiaHero";
import { Today } from "@/components/guia/Today";
import { TideSection } from "@/components/guia/TideSection";
import { Gastronomy } from "@/components/guia/Gastronomy";
import { BeachesSection } from "@/components/guia/BeachesSection";
import { ExperiencesSection } from "@/components/guia/ExperiencesSection";
import { Wellness } from "@/components/guia/Wellness";
import { FlatSection } from "@/components/guia/FlatSection";
import { MapSection } from "@/components/guia/MapSection";
import { Itineraries } from "@/components/guia/Itineraries";
import { ServicesSection } from "@/components/guia/ServicesSection";
import { HostContact } from "@/components/guia/HostContact";
import { StaySection } from "@/components/guia/StaySection";
import { guiaMeta } from "@/content/guia";

const title = "Guia do hóspede · Flat do Mar | Muro Alto, Porto de Galinhas";
const description =
  "Concierge digital do Flat do Mar no Makia Beach Experience: onde comer, praias, passeios, massagem, clima, maré e mapa de Muro Alto e Porto de Galinhas.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guia/" },
  openGraph: { type: "website", locale: "pt_BR", url: "/guia/", title, description, images: [{ url: "/images/guia-muro-alto-1600.webp", width: 1600, height: 1132 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/guia-muro-alto-1600.webp"] },
};

export default function GuiaPage() {
  return (
    <Providers>
      <GuiaDataProvider>
        <link rel="preload" as="image" href="/images/guia-muro-alto-800.webp" imageSrcSet="/images/guia-muro-alto-800.webp 800w, /images/guia-muro-alto-1600.webp 1600w" imageSizes="100vw" fetchPriority="high" />
        <link rel="preconnect" href="https://api.open-meteo.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://marine-api.open-meteo.com" crossOrigin="anonymous" />
        <GuiaHeader />
        <main id="conteudo" className="guia-root overflow-x-clip">
          <GuiaHero />
          <Today />
          <TideSection />
          <Gastronomy />
          <BeachesSection />
          <ExperiencesSection />
          <Wellness />
          <FlatSection />
          <StaySection />
          <MapSection />
          <Itineraries />
          <HostContact />
          <ServicesSection />
          <aside className="container-x pb-12 text-xs text-ink-soft">
            <p>
              Guia preparado pelos anfitriões do Flat do Mar. Informações verificadas em {guiaMeta.verificadoEm}; podem mudar sem aviso — confirme horários e
              condições com cada estabelecimento. Fotos de paisagem: Wikimedia Commons (autor e licença em cada foto); imagens marcadas como ilustrativas não
              mostram o lugar citado. As recomendações não substituem a orientação de guarda-vidas e profissionais locais.
            </p>
          </aside>
        </main>
        <Footer />
        <MobileTabBar />
      </GuiaDataProvider>
    </Providers>
  );
}
