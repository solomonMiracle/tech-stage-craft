import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import streetPortrait from "@/assets/IMG-20260816-WA0018.jpg";
import euMWTalk from "@/assets/file_000000005b98820abf4c5ddf2b73478b.png";
import panel1 from "@/assets/IMG-20261026-WA0023.jpg";
import presenting from "@/assets/61497.png";
import micSession1 from "@/assets/IMG-20260818-WA0010.jpg";
import micSession2 from "@/assets/IMG-20260818-WA0011-2.jpg";
import ceoDinner from "@/assets/IMG_20261007_165250_412.jpg";
import peersHallway from "@/assets/IMG-20260713-WA0063.jpg";
import microwaveWeek from "@/assets/IMG_20261009_080849_284.jpg";
import manchesterMet from "@/assets/IMG-20260803-WA0025.jpg";
import assetGroupWide from "@/assets/IMG-20260730-WA0066.jpg";
import keynote from "@/assets/IMG-20260818-WA0011.jpg";
import bridgeAI from "@/assets/IMG_20261026_132528_507.jpg";
import dellExpo from "@/assets/IMG_20251112_165255_280.jpg";

const moments = [
  {
    src: streetPortrait,
    alt: "Miracle Agholor in a gray suit, London",
    title: "London",
    caption: "Founder & CEO of VizionMinds Technology Group — technologist, author, and speaker.",
  },
  {
    src: euMWTalk,
    alt: "Presenting research at European Microwave Week 2026",
    title: "European Microwave Week 2026",
    caption: "Presenting AI-engine research for green hybrid RF-FSO subsystems to a full conference hall.",
  },
  {
    src: keynote,
    alt: "Keynote address",
    title: "Keynote Address",
    caption: "Speaking on the technologies and policies that will shape institutions in the decade ahead.",
  },
  {
    src: panel1,
    alt: "Panel discussion at Innovate UK BridgeAI",
    title: "Innovate UK BridgeAI Panel",
    caption: "Discussing the acceleration of AI deployment alongside industry leaders at the UK's national innovation agency.",
  },
  {
    src: presenting,
    alt: "Presenting in a technology conference room",
    title: "Technology Conference Presentation",
    caption: "Breaking down complex technology for professional and academic audiences.",
  },
  {
    src: micSession1,
    alt: "Leading a conference session",
    title: "Conference Session",
    caption: "Leading a session on artificial intelligence and communications systems.",
  },
  {
    src: micSession2,
    alt: "Taking questions from the audience",
    title: "Audience Discussion",
    caption: "Taking questions on AI, agentic systems, and the future of deep technology.",
  },
  {
    src: ceoDinner,
    alt: "Dinner with CEOs and professors in London",
    title: "Dinner with CEOs & Professors, London",
    caption: "The conversations where deep tech meets business strategy and partnerships are born.",
  },
  {
    src: peersHallway,
    alt: "With fellow professionals and researchers",
    title: "With Industry Peers",
    caption: "Building the relationships that move research and industry forward.",
  },
  {
    src: microwaveWeek,
    alt: "With researchers at European Microwave Week, ExCeL London",
    title: "European Microwave Week, ExCeL London",
    caption: "With fellow researchers advancing work in RF, radar, and sensing technologies.",
  },
  {
    src: manchesterMet,
    alt: "ASSET conference at Manchester Metropolitan University",
    title: "ASSET Conference, Manchester Metropolitan University",
    caption: "With the international research community at the ASSET conference on adaptive and sustainable engineering.",
  },
  {
    src: assetGroupWide,
    alt: "With ASSET conference delegates",
    title: "With ASSET Conference Delegates",
    caption: "Connecting with engineers, academics, and innovators from across continents.",
  },
  {
    src: bridgeAI,
    alt: "Attending the BridgeAI programme",
    title: "BridgeAI: Accelerating AI Deployment",
    caption: "Present at the BridgeAI programme — in the room where research becomes reality.",
  },
  {
    src: dellExpo,
    alt: "At a technology expo with a Dell Technologies representative",
    title: "Technology Expo, with Dell Technologies",
    caption: "With industry partners at a leading technology expo.",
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
            Photo Gallery
          </h2>
          <div className="divider-red mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Keynotes and panels, dinners with CEOs and professors, conferences and
            collaborations — real moments from the journey.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {moments.map((moment, index) => (
            <motion.figure
              key={moment.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 + (index % 4) * 0.08 }}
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
                <h3 className="text-base font-semibold text-foreground mb-1.5">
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
