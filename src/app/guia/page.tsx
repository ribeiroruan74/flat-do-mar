import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import { Footer } from "@/components/Footer";
import { GuiaDataProvider } from "@/components/guia/GuiaData";
import { GuiaHeader } from "@/components/guia/GuiaHeader";
import { GuiaHero } from "@/components/guia/GuiaHero";
import { CategoryNav } from "@/components/guia/CategoryNav";
import { Today } from "@/components/guia/Today";
import { EatSection } from "@/components/guia/EatSection";
import { BeachesSection } from "@/components/guia/BeachesSection";
import { ExperiencesSection } from "@/components/guia/ExperiencesSection";
import { TideSection } from "@/components/guia/TideSection";
import { ConveniencesSection } from "@/components/guia/ConveniencesSection";
import { FlatSection } from "@/components/guia/FlatSection";
import { MapSection } from "@/components/guia/MapSection";
import { Itineraries } from "@/components/guia/Itineraries";
import { guiaMeta } from "@/content/guia";

const title = "Guia do hóspede · Flat do Mar | Muro Alto, Porto de Galinhas";
const description =
  "Concierge digital do Flat do Mar: onde comer, praias, passeios, previsão do tempo, tábua de maré e mapa de Muro Alto e Porto de Galinhas.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guia/" },
  openGraph: { type: "website", locale: "pt_BR", url: "/guia/", title, description, images: [{ url: "/images/guia-cupe-1600.webp", width: 1600, height: 1025 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/guia-cupe-1600.webp"] },
};

export default function GuiaPage() {
  return (
    <Providers>
      <GuiaDataProvider>
        <link rel="preload" as="image" href="/images/guia-cupe-800.webp" imageSrcSet="/images/guia-cupe-800.webp 800w, /images/guia-cupe-1600.webp 1600w" imageSizes="100vw" fetchPriority="high" />
        <link rel="preconnect" href="https://api.open-meteo.com" crossOrigin="anonymous" />
        <GuiaHeader />
        <main id="conteudo" className="guia-root overflow-x-clip">
          <GuiaHero />
          <CategoryNav />
          <Today />
          <EatSection />
          <BeachesSection />
          <ExperiencesSection />
          <TideSection />
          <ConveniencesSection />
          <FlatSection />
          <MapSection />
          <Itineraries />
          <aside className="container-x pb-16 text-xs text-ink-soft">
            <p>
              Guia preparado pelos anfitriões do Flat do Mar. Informações verificadas em {guiaMeta.verificadoEm}; podem mudar sem aviso — confirme horários e
              condições diretamente com cada estabelecimento. Fotografias de paisagem: Wikimedia Commons (autores e licenças indicados em cada foto). As
              recomendações não substituem a orientação de guarda-vidas e profissionais locais.
            </p>
          </aside>
        </main>
        <Footer />
      </GuiaDataProvider>
    </Providers>
  );
}
