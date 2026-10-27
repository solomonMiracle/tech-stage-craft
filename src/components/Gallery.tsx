import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import panel1 from "@/assets/IMG-20261026-WA0023.jpg.asset.json";
import panel2 from "@/assets/IMG-20261026-WA0026.jpg.asset.json";
import conferenceHall from "@/assets/IMG_20261026_132528_507.jpg.asset.json";
import microwaveWeek from "@/assets/IMG_20261009_080849_284.jpg.asset.json";
import ceoDinner from "@/assets/IMG_20261007_165250_412.jpg.asset.json";
import lateNight from "@/assets/IMG_20260919_180813_717.jpg.asset.json";
import committee from "@/assets/IMG-20260818-WA0011.jpg.asset.json";
import lectern from "@/assets/IMG-20260803-WA0019.jpg.asset.json";

const moments = [
  {
    src: panel1.url,
    alt: "Panel discussion at Innovate UK BridgeAI",
    title: "On the Panel — Innovate UK BridgeAI",
    caption: "Discussing the acceleration of AI deployment alongside industry leaders at the UK's national innovation agency.",
  },
  {
    src: lectern.url,
    alt: "Presenting at a lectern",
    title: "Commanding the Room",
    caption: "Delivering a presentation on deep technology and how businesses can harness it for real impact.",
  },
  {
    src: ceoDinner.url,
    alt: "Dinner with CEOs and professors",
    title: "At the Table with CEOs & Professors",
    caption: "Over dinner in London — the conversations where deep tech meets business strategy and partnerships are born.",
  },
  {
    src: microwaveWeek.url,
    alt: "With researchers at European Microwave Week",
    title: "With Researchers — European Microwave Week",
    caption: "Standing with fellow researchers at ExCeL London, advancing work in RF, radar, and sensing technologies.",
  },
  {
    src: committee.url,
    alt: "Speaking in a committee session",
    title: "Before the Committee",
    caption: "Speaking on the technologies and policies that will shape institutions in the decade ahead.",
  },
  {
    src: lateNight.url,
    alt: "Working late into the night",
    title: "The Nights Nobody Sees",
    caption: "Behind every keynote and every award — countless late nights building, writing, and pushing for impact.",
  },
  {
    src: conferenceHall.url,
    alt: "Audience at a BridgeAI conference",
    title: "Where Ideas Meet Audiences",
    caption: "At BridgeAI: Accelerating AI Deployment — engaging with the people turning research into reality.",
  },
  {
    src: panel2.url,
    alt: "Panel discussion at Innovate UK",
    title: "Among Peers",
    caption: "Sharing the stage with founders, researchers, and policymakers shaping the future of artificial intelligence.",
  },
];

export const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="moments" className="py-24 lg:py-32" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-accent uppercase tracking-widest">In the Field</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Moments That Tell the Story
          </h2>
          <div className="divider-red mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Panels and podcasts, dinners with CEOs and professors, committee rooms and
            conference halls — and the quiet late nights that make all of it possible.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {moments.map((moment, index) => (
            <motion.figure
              key={moment.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 + index * 0.08 }}
              className="group card-elevated overflow-hidden"
            >
              <div className="overflow-hidden">
                <img
                  src={moment.src}
                  alt={moment.alt}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <figcaption className="p-5">
                <h3 className="font-display text-base font-semibold text-foreground mb-1.5">
                  {moment.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {moment.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
