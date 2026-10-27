import { motion } from "framer-motion";
import heroPortrait from "@/assets/IMG_20260114_233349_287_1.png";

export const Hero = () => {
  return (
    <section className="relative">
      <div className="section-container relative z-10 pt-32 lg:pt-40 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Content — Priestley-style: bold headline, bold lead-ins, pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-2 lg:order-1 lg:col-span-6"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.02] mb-8 tracking-tight">
              Build the future.
              <br />
              Lead with <span className="text-accent">intelligence.</span>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-5 max-w-xl">
              If you're looking for a speaker, author, or deep technology leader
              who turns complex ideas into real-world impact — you're in the
              right place.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-5 max-w-xl">
              <strong className="text-foreground font-semibold">Miracle Agholor</strong> is
              an AI researcher, published author, and keynote speaker working at
              the intersection of artificial intelligence, agentic systems, and
              data sovereignty.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-5 max-w-xl">
              He is the <strong className="text-foreground font-semibold">Founder &amp; CEO of
              VizionMinds Technology Group</strong> — a deep technology company
              building autonomous intelligence for resilient sensing and
              connectivity, with collaborations across the UK, USA, and
              internationally.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl">
              He's been featured on Channels TV, BusinessDay, Daily Trust, and
              AFL Magazine — and recognised with the Africa Under 40 CEOs Award.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="btn-primary">
                Book Miracle to Speak
              </a>
              <a
                href="https://www.linkedin.com/posts/miracleagholor-tech_artificial-intelligence-and-the-future-of-activity-7425837007861485568-RCbn"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
              >
                Watch TV Interview
              </a>
            </div>
          </motion.div>

          {/* Portrait — large rounded card, Priestley-style */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="order-1 lg:order-2 lg:col-span-6"
          >
            <img
              src={heroPortrait}
              alt="Miracle Agholor — Founder, Author & Keynote Speaker"
              className="w-full h-auto object-cover rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
