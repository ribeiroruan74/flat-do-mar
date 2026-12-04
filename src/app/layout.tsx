import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
import { flat, photos, site } from "@/content/site";

const title = "Flat do Mar · Makia Beach | Hospedagem em Muro Alto, Pernambuco";
const description =
  "Flat inteiro para até 5 hóspedes no Makia Beach Experience, em Muro Alto (Ipojuca – PE). Quarto climatizado, cozinha completa, varanda com vista para a piscina e acesso à estrutura de lazer do condomínio.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: site.name,
  keywords: ["Flat do Mar", "Makia Beach", "Muro Alto", "Porto de Galinhas", "Ipojuca", "flat para temporada", "hospedagem Pernambuco"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title,
    description,
    images: [{ url: "/images/og-flat-do-mar.jpg", width: 1200, height: 630, alt: photos.piscina.alt }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og-flat-do-mar.jpg"] },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#173C47",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Dados estruturados: somente informações confirmadas no anúncio. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VacationRental",
  name: `${site.name} · ${site.condo}`,
  description,
  url: site.url,
  sameAs: [site.airbnbUrl, site.bookingUrl],
  image: Object.values(photos).map((p) => `${site.url}/images/${p.src}-${p.widths[p.widths.length - 1]}.webp`),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ipojuca",
    addressRegion: "PE",
    addressCountry: "BR",
    streetAddress: "Makia Beach Experience, Muro Alto",
  },
  containsPlace: {
    "@type": "Accommodation",
    occupancy: { "@type": "QuantitativeValue", maxValue: flat.guests },
    numberOfBedrooms: flat.bedrooms,
    numberOfBathroomsTotal: flat.bathrooms,
    petsAllowed: false,
    amenityFeature: flat.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })),
  },
  ...(site.checkIn ? { checkinTime: site.checkIn } : {}),
  ...(site.checkOut ? { checkoutTime: site.checkOut } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preload" as="image" href="/images/makia-piscina-1024.webp" imageSrcSet="/images/makia-piscina-640.webp 640w, /images/makia-piscina-1024.webp 1024w" imageSizes="100vw" fetchPriority="high" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:text-sea">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
