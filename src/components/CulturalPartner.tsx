import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import weAreTogether from "@/assets/mimike-we-are-together.jpg";
import reflection from "@/assets/mimike-reflection.jpg";
import optimism from "@/assets/mimike-optimism.jpg";

const works = [
  {
    src: weAreTogether,
    title: "We Are Together",
    theme: "Alliance",
    note: "Interlocking blocks of navy, charcoal and textured white, joined by bursts of orange and gold. Separate shapes that become stronger as one.",
    link: "https://mimikeart.com/products/we-are-together",
  },
  {
    src: reflection,
    title: "Reflection",
    theme: "Clarity",
    note: "Tall dark forms rise like city towers through misty white, mirrored in pools of gold and cool blue.",
    link: "https://mimikeart.com/products/reflection",
  },
  {
    src: optimism,
    title: "Optimism",
    theme: "Progress",
    note: "A radiant palette knife composition that sets a constructive, forward looking tone for the room.",
    link: "https://mimikeart.com/products/optimism",
  },
];

export const CulturalPartner = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="cultural-partner" className="py-24 lg:py-32 bg-background" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-14"
        >
          <div className="lg:col-span-6">
            <span className="text-sm font-medium text-accent uppercase tracking-widest">
              Cultural &amp; Ambience Partner
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mt-4 tracking-tight">
              VX International with Mimike Art &amp; <span className="text-accent">Interiors.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pt-10">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              At VX International our conversations centre on trust, human agency and responsible deep
              technology. Mimike Art &amp; Interiors brings original oil paintings, hand painted on canvas
              in Manchester and signed by the artist, into the rooms where those conversations happen.
            </p>
            <a
              href="https://mimikeart.com/collections/original-artwork"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              View the Original Artwork Collection
            </a>
          </div>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-3">
          {works.map((work, index) => (
            <motion.a
              key={work.title}
              href={work.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
              className="group block"
            >
              <div className="overflow-hidden">
                <img
                  src={work.src}
                  alt={`${work.title}, original oil painting by Mimike Art & Interiors`}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {work.theme}
              </p>
              <h3 className="mt-2 flex items-center justify-between gap-3 text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                {work.title}
                <ArrowUpRight size={18} className="flex-shrink-0" />
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{work.note}</p>
              <p className="mt-3 text-sm text-muted-foreground/80">Oil on canvas, 76 × 102 cm, framed</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
