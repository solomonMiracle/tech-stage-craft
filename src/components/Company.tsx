import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Radar, Satellite, Network, ArrowUpRight, Building2 } from "lucide-react";

const capabilities = [
  {
    icon: Brain,
    title: "Multi-Agent AI",
    description: "Autonomous agents that diagnose faults, explain causes, and coordinate recovery — with human oversight built in.",
  },
  {
    icon: Radar,
    title: "RF, Radar & Sensing",
    description: "Through-material radar imaging, non-destructive testing, and low-power sensing developed alongside AI signal analysis.",
  },
  {
    icon: Network,
    title: "Next-Generation Networks",
    description: "Resilient Open RAN and private 5G, with digital twins that test decisions before physical intervention.",
  },
  {
    icon: Satellite,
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
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-accent uppercase tracking-widest">Founder & CEO</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
              VizionMinds Technology Group
            </h2>
            <div className="w-16 h-1 rounded-full bg-accent mb-8" />

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I founded <span className="text-foreground font-medium">VizionMinds Technology Group</span> — 
              a <span className="text-foreground font-medium">deep technology company</span> building 
              autonomous intelligence for resilient sensing and connectivity. Networks fail, sensors drift, 
              and infrastructure ages. We develop multi-agent AI that finds the cause and coordinates recovery.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              With engineering teams in the <span className="text-foreground font-medium">United Kingdom</span> and{" "}
              <span className="text-foreground font-medium">Nigeria</span>, our platforms span analytical 
              intelligence, space intelligence, and digital twins — deep tech built for real-world impact 
              across energy, health, defense, agriculture, and beyond.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.viziontechnology.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Building2 size={18} className="mr-2" />
                Visit VizionMinds
              </a>
              <a href="#contact" className="btn-outline-light">
                Partner With Us
              </a>
            </div>
          </motion.div>

          {/* Capabilities Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {capabilities.map((cap, index) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="p-6 bg-secondary/50 border border-border rounded-lg group hover:border-accent/50 transition-all duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-accent/10 text-accent mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                  <cap.icon size={24} />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-muted-foreground">{cap.description}</p>
              </motion.div>
            ))}
            <motion.a
              href="https://www.viziontechnology.com/platforms"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="sm:col-span-2 flex items-center justify-center gap-2 p-4 border border-accent/30 rounded-lg text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300 text-sm font-medium"
            >
              Explore Our Platforms <ArrowUpRight size={16} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
