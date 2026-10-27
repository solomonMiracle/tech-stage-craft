import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";
import heroAction from "@/assets/file_000000005b98820abf4c5ddf2b73478b.png";

export const Hero = () => {
  return (
    <section className="relative border-b border-border">
      <div className="section-container relative z-10 pt-28 lg:pt-36 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Content — Dorsey-style: headline, quote, demo button */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-2 lg:order-1 lg:col-span-6"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.05] mb-8 tracking-tight">
              Inside the Mind of Miracle Agholor
            </h1>

            <blockquote className="border-l-2 border-accent pl-6 mb-8">
              <p className="text-lg sm:text-xl text-foreground/90 font-light leading-relaxed italic">
                "Technology should serve people, institutions, and entire
                economies — that conviction drives everything I build, write,
                and say."
              </p>
              <footer className="mt-3 text-sm text-muted-foreground not-italic">
                — Miracle Agholor, Founder &amp; CEO, VizionMinds Technology Group
              </footer>
            </blockquote>

            <p className="text-base text-muted-foreground leading-relaxed mb-10 max-w-xl">
              AI researcher, published author, and keynote speaker working at the
              intersection of artificial intelligence, agentic systems, and data
              sovereignty — with collaborations across the UK, USA, and internationally.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.linkedin.com/posts/miracleagholor-tech_artificial-intelligence-and-the-future-of-activity-7425837007861485568-RCbn"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light gap-2"
              >
                Watch TV Interview
                <PlayCircle size={18} strokeWidth={1.5} />
              </a>
              <a href="#contact" className="btn-primary">
                Book for Speaking
              </a>
            </div>
          </motion.div>

          {/* Action photo — on stage, Dorsey-style */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="order-1 lg:order-2 lg:col-span-6"
          >
            <div className="relative">
              <img
                src={heroAction}
                alt="Miracle Agholor presenting AI research on stage at European Microwave Week 2026"
                className="w-full h-auto object-cover rounded-sm border border-border"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm px-5 py-3 border-t border-border">
                <p className="text-xs text-muted-foreground tracking-wide">
                  On stage at European Microwave Week 2026 — presenting AI-engine research for green hybrid RF-FSO subsystems
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
