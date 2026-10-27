import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "2", label: "Published Books", href: "#publications" },
  { value: "4+", label: "Major Media Features", href: "#speaking" },
  { value: "3", label: "Continents of Collaboration", href: "#journey" },
  { value: "1", label: "Deep Technology Company", href: "#company" },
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
    <section className="border-b border-border" ref={ref}>
      {/* Stats band — Dorsey-style, directly under the hero */}
      <div className="bg-secondary/40 py-14 lg:py-16">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            {stats.map((stat, index) => (
              <motion.a
                key={stat.label}
                href={stat.href}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="font-display text-5xl lg:text-6xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground underline-offset-4 group-hover:underline">
                  {stat.label} →
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Featured-in strip */}
      <div className="py-12">
        <div className="section-container text-center">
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
        </div>
      </div>
    </section>
  );
};
