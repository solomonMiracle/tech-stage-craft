import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "2", label: "Published Books" },
  { value: "4+", label: "Major Media Features" },
  { value: "3", label: "Continents of Collaboration" },
  { value: "1", label: "Deep Technology Company" },
];

const outlets = [
  "Channels TV",
  "BusinessDay",
  "Daily Trust",
  "AFL Magazine",
  "European Microwave Week",
  "Innovate UK BridgeAI",
];

export const FeaturedIn = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 lg:py-20 border-b border-border" ref={ref}>
      <div className="section-container">
        {/* Stats row — Dorsey-style bold numbers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-5xl lg:text-6xl font-bold text-accent mb-2">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured-in strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
            Featured &amp; Appearing On
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {outlets.map((outlet) => (
              <span
                key={outlet}
                className="font-display text-lg sm:text-xl text-muted-foreground/70 hover:text-foreground transition-colors duration-300"
              >
                {outlet}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
