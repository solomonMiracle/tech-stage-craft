import { motion } from "framer-motion";
import { Play } from "lucide-react";
import heroPortrait from "@/assets/IMG-20260818-WA0011-3.jpg";

const TV_LINK =
  "https://www.linkedin.com/posts/miracleagholor-tech_artificial-intelligence-and-the-future-of-activity-7425837007861485568-RCbn";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background pt-20 lg:pt-0">
      {/* Photo: full width on mobile fading down, right half on desktop fading left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="relative h-[52vh] min-h-[340px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]"
      >
        <img
          src={heroPortrait}
          alt="Miracle Agholor presenting with a microphone at a conference"
          className="h-full w-full object-cover object-top lg:object-[67%_top]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-background lg:hidden" />
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-background via-background/40 to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-b from-transparent to-background lg:block" />
      </motion.div>

      <div className="section-container relative z-10 pb-16 pt-12 lg:mt-0 lg:flex lg:min-h-[92vh] lg:items-center lg:pb-0 lg:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-xl"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            AI Engineer · Consultant · Speaker
          </motion.p>

          <h1 className="mb-7 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[4.2rem]">
            Engineering Intelligence.{" "}
            <span className="text-accent">Building the Future.</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mb-8 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Miracle Agholor is an AI engineer, consulting expert, published
            author and keynote speaker, and the Founder and CEO of VizionMinds
            Technology Group, a deep technology company advancing sovereign,
            intelligent systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mb-10 space-y-4 border-l-2 border-accent/60 pl-5 text-base leading-relaxed text-muted-foreground"
          >
            <p>
              <span className="font-semibold text-foreground">Engineer.</span>{" "}
              Designs AI and agentic systems across communications, space,
              energy, health, defense and agriculture.
            </p>
            <p>
              <span className="font-semibold text-foreground">Trusted.</span>{" "}
              Serves on the IEEE P3718 expert team shaping global hardware
              security standards, and advises organizations as a consulting AI
              engineer.
            </p>
            <p>
              <span className="font-semibold text-foreground">Heard.</span>{" "}
              Keynotes and panels from European Microwave Week to Innovate UK
              BridgeAI, featured on Channels TV, BusinessDay and Daily Trust.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <a
              href={TV_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-5 rounded-full border border-foreground/40 py-2.5 pl-7 pr-2.5 text-base font-semibold text-foreground transition-colors hover:border-foreground"
            >
              Watch TV Interview
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background">
                <Play className="h-4 w-4 fill-current" />
              </span>
            </a>
            <a href="#contact" className="btn-primary">
              Book Miracle to Speak
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
