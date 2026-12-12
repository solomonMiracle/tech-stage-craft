import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "5", label: "Published Books", href: "#publications" },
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
  "Amazon",
  "LinkedIn",
];

export const FeaturedIn = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="border-y border-card-foreground/15 bg-card" ref={ref}>
      {/* As Seen In, scrolling carousel, Priestley-style */}
      <div className="py-10">
        <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-card-foreground mb-8">
          <span className="text-primary">●</span>&nbsp;&nbsp;As Seen In
        </p>
        <div className="marquee">
          <div className="marquee-track">
            {[...outlets, ...outlets].map((outlet, i) => (
              <span
                key={`${outlet}-${i}`}
                className="text-xl sm:text-2xl font-bold text-card-foreground/50 whitespace-nowrap hover:text-card-foreground transition-colors duration-300"
              >
                {outlet}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats band */}
      <div className="border-t border-card-foreground/15 py-14 lg:py-16">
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
                <div className="text-5xl lg:text-6xl font-extrabold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-sm text-card-foreground/70 underline-offset-4 group-hover:underline">
                  {stat.label} →
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
