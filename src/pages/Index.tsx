import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FeaturedIn } from "@/components/FeaturedIn";
import { About } from "@/components/About";
import { Journey } from "@/components/Journey";
import { Company } from "@/components/Company";
import { Expertise } from "@/components/Expertise";
import { Consulting } from "@/components/Consulting";
import { Speaking } from "@/components/Speaking";
import { Gallery } from "@/components/Gallery";
import { CulturalPartner } from "@/components/CulturalPartner";
import { Publications } from "@/components/Publications";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <FeaturedIn />
        <About />
        <Journey />
        <Company />
        <Expertise />
        <Consulting />
        <Speaking />
        <Gallery />
        <CulturalPartner />
        <Publications />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
