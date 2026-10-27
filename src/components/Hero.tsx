import { motion } from "framer-motion";
import { Linkedin, BookOpen } from "lucide-react";
import heroPortrait from "@/assets/IMG_20260905_130605_367.jpg.asset.json";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center border-b border-border">
      <div className="section-container relative z-10 pt-28 lg:pt-32 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-6">
              Technologist · Author · Speaker
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-[1.02] mb-6 tracking-tight">
              Miracle Agholor
            </h1>

            <div className="w-16 h-px bg-accent mb-8" />

            <p className="text-xl sm:text-2xl text-foreground font-light leading-relaxed mb-6 max-w-xl">
              Founder & CEO of VizionMinds Technology Group — a deep technology
              company building autonomous intelligence for resilient sensing and
              connectivity.
            </p>

            <p className="text-base text-muted-foreground leading-relaxed mb-10 max-w-xl">
              AI researcher, published author, and keynote speaker working at the
              intersection of artificial intelligence, agentic systems, and data
              sovereignty — with collaborations across the UK, USA, and internationally.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a href="#contact" className="btn-primary">
                Book for Speaking
              </a>
              <a href="#publications" className="btn-outline-light">
                Explore Publications
              </a>
            </div>

            {/* Credentials row */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <span>Africa Under 40 CEOs Award 2025</span>
              <span className="hidden sm:inline w-px h-4 bg-border" />
              <span>British Computer Society Member</span>
              <span className="hidden sm:inline w-px h-4 bg-border" />
              <span>First Class Honours, UEL</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 mt-10">
              <span className="text-xs text-muted-foreground uppercase tracking-widest">Follow</span>
              <div className="w-8 h-px bg-border" />
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/in/miracleagholor-tech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:border-accent hover:text-accent transition-colors duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={17} strokeWidth={1.5} />
                </a>
                <a
                  href="https://www.amazon.co.uk/Agentic-Intelligence-Security-Future-Governance/dp/B0GF48HJTF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:border-accent hover:text-accent transition-colors duration-300"
                  aria-label="Book on Amazon"
                >
                  <BookOpen size={17} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Portrait — clean editorial framing */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <div className="relative max-w-sm mx-auto lg:ml-auto">
              <div className="absolute -top-4 -left-4 w-full h-full border border-accent/30 rounded-sm" />
              <img
                src={heroPortrait.url}
                alt="Miracle Agholor — Technology Professional & Speaker"
                className="relative w-full h-auto object-cover object-top rounded-sm border border-border"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
