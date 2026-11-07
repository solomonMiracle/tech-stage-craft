import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const capabilities = [
  {
    title: "Multi-Agent AI",
    description: "Autonomous agents that diagnose faults, explain causes, and coordinate recovery, with human oversight built in.",
  },
  {
    title: "RF, Radar & Sensing",
    description: "Through-material radar imaging, non-destructive testing, and low-power sensing developed alongside AI signal analysis.",
  },
  {
    title: "Next-Generation Networks",
    description: "Resilient Open RAN and private 5G, with digital twins that test decisions before physical intervention.",
  },
  {
    title: "Space Intelligence",
    description: "Satellite-derived analytics, change detection, and location intelligence for institutional use.",
  },
];

export const Company = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="company" className="py-24 lg:py-32 bg-secondary" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Content, same editorial style as the hero */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Founder &amp; CEO</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-card-foreground mt-4 mb-8 tracking-tight">
              VizionMinds
              <br />
              Technology <span className="text-primary">Group.</span>
            </h2>

            <p className="text-lg text-card-foreground/70 leading-relaxed mb-5">
              I founded <strong className="text-card-foreground font-semibold">VizionMinds
              Technology Group</strong>, a <strong className="text-card-foreground font-semibold">deep
              technology company</strong> building autonomous intelligence for
              resilient sensing and connectivity. Networks fail, sensors drift,
              and infrastructure ages. We develop multi-agent AI that finds the
              cause and coordinates recovery.
            </p>
            <p className="text-lg text-card-foreground/70 leading-relaxed mb-10">
              With engineering teams in the <strong className="text-card-foreground font-semibold">United
              Kingdom</strong> and <strong className="text-card-foreground font-semibold">Nigeria</strong>,
              our platforms span analytical intelligence, space intelligence,
              and digital twins, deep tech built for real-world impact across
              energy, health, defense, agriculture, and beyond.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.viziontechnology.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Visit VizionMinds
              </a>
              <a href="#contact" className="btn-outline-dark">
                Partner With Us
              </a>
            </div>
          </motion.div>

          {/* Capabilities, clean divided list, no icon boxes */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-3xl sm:text-4xl font-extrabold text-card-foreground mb-5">Our Team</h3>
            <p className="text-lg text-card-foreground/70 leading-relaxed mb-8">
              Engineering teams in the United Kingdom and Nigeria, working across autonomous intelligence, sensing and connectivity.
            </p>
            <div>
              {capabilities.map((cap, index) => (
                <div key={cap.title} className="py-6 px-1">
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-sm font-semibold text-card-foreground/50 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-bold text-card-foreground">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-card-foreground/70 leading-relaxed pl-9">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
            <a
              href="https://www.viziontechnology.com/platforms"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              Explore Our Platforms <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
