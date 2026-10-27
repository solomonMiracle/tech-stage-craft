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
import { Publications } from "@/components/Publications";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturedIn />
        <About />
        <Journey />
        <Company />
        <Expertise />
        <Consulting />
        <Speaking />
        <Gallery />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
