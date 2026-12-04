import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Gallery } from "@/components/Gallery";
import { Makia } from "@/components/Makia";
import { Location } from "@/components/Location";
import { HowToBook } from "@/components/HowToBook";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";

export default function Home() {
  return (
    <Providers>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Gallery />
        <Makia />
        <Location />
        <HowToBook />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingContact />
    </Providers>
  );
}
