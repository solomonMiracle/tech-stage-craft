import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroPortrait from "@/assets/founder-studio-portrait.jpg.asset.json";

const TV_LINK =
  "https://www.linkedin.com/posts/miracleagholor-tech_artificial-intelligence-and-the-future-of-activity-7425837007861485568-RCbn";

export const Hero = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.08]);
  return (
    <section ref={sectionRef} aria-label="Introducing Miracle Agholor" className="relative isolate overflow-hidden bg-background pt-20 lg:pt-0">
      {/* Photo: full width on mobile fading down, right half on desktop fading left */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="relative h-[320px] w-full overflow-hidden sm:h-[420px] lg:absolute lg:bottom-0 lg:right-0 lg:top-24 lg:h-auto lg:w-[60%]"
      >
        <motion.img
          src={heroPortrait.url}
          alt="Studio portrait in a pink blazer"
          className="h-full w-full object-cover object-[65%_top] lg:object-[58%_top]"
          fetchPriority="high"
          style={reduceMotion ? undefined : { y: photoY, scale: photoScale }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background lg:hidden" />
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-background via-background/65 to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 bg-gradient-to-b from-transparent to-background lg:block" />
      </motion.div>

      <div className="section-container relative z-10 -mt-7 pb-14 lg:mt-0 lg:flex lg:min-h-[820px] lg:items-center lg:pb-20 lg:pt-40">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl lg:max-w-[600px]"
        >
          <h1 className="mb-7 text-[32px] font-extrabold leading-[1.15] tracking-normal text-foreground sm:text-5xl lg:text-[48px] xl:text-[52px]">
            <span className="block">Engineering Intelligence.</span>
            <span className="block">Building the Future.</span>
          </h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mb-8 max-w-xl text-lg font-normal leading-[1.65] tracking-normal text-foreground/80 sm:text-xl"
          >
            Miracle Agholor is a UK-based AI engineer, consultant and researcher
            working on agentic AI, 6G/IoT systems and AI governance. Author of
            five books and published in IEEE and MDPI Telecom. MBCS.
            As Founder and CEO of VizionMinds Technology Group, he leads work
            on autonomous intelligence, resilient sensing and connectivity.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mb-8 max-w-xl space-y-5 text-base leading-relaxed tracking-normal text-foreground/80 sm:text-lg"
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
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <Button asChild variant="signature" className="h-14 pl-6 pr-2 text-base">
            <a
              href={TV_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="gap-5"
            >
              Watch TV Interview
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-card-foreground text-card">
                <Play className="h-4 w-4 fill-current" />
              </span>
            </a>
            </Button>
            <Button asChild variant="link" className="h-12 px-0 text-base text-foreground underline-offset-4 hover:text-accent motion-safe:hover:[&_svg]:translate-x-1 [&_svg]:transition-transform">
            <a href="#contact">
              Book Miracle to Speak
               <ArrowUpRight aria-hidden="true" />
            </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
