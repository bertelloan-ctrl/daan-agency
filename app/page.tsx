import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ReelStrip } from "@/components/ReelStrip";
import { ClientsMarquee } from "@/components/ClientsMarquee";
import { Band } from "@/components/Band";
import { Sectors } from "@/components/Sectors";
import { Services } from "@/components/Services";
import { WorkGrid } from "@/components/WorkGrid";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Film } from "@/components/Film";
import { Process } from "@/components/Process";
import { BehindScenes } from "@/components/BehindScenes";
import { CaseStudies } from "@/components/CaseStudies";
import { ProductBrands } from "@/components/ProductBrands";
import { WhyDaan } from "@/components/WhyDaan";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Interactions } from "@/components/Interactions";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <ReelStrip />
        <ClientsMarquee />
        <Band />
        <Sectors />
        <Services />
        <WorkGrid />
        <BeforeAfter />
        <Film />
        <Process />
        <BehindScenes />
        <CaseStudies />
        <ProductBrands />
        <WhyDaan />
        <CTA />
      </main>
      <Footer />
      <Interactions />
    </>
  );
}
