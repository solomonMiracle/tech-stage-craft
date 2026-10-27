import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import euMWTalk from "@/assets/file_000000005b98820abf4c5ddf2b73478b.png";
import panel1 from "@/assets/IMG-20261026-WA0023.jpg";
import presenting from "@/assets/61497.png";
import ceoDinner from "@/assets/IMG_20261007_165250_412.jpg";
import peersHallway from "@/assets/IMG-20260713-WA0063.jpg";
import microwaveWeek from "@/assets/IMG_20261009_080849_284.jpg";
import manchesterMet from "@/assets/IMG-20260803-WA0025.jpg";
import keynote from "@/assets/IMG-20260818-WA0011.jpg";
import dellExpo from "@/assets/IMG_20251112_165255_280.jpg";

const moments = [
  {
    src: euMWTalk,
    alt: "Presenting research at European Microwave Week 2026",
    title: "European Microwave Week 2026",
    caption: "Presenting research on AI-enabled green hybrid radio frequency and free-space optics subsystems, and how organisations can collaborate effectively to expand.",
  },
  {
    src: keynote,
    alt: "Keynote address",
    title: "Keynote Address",
    caption: "Delivering a keynote on building smart AI integration and deployment systems for the communications industry, spanning 5G, 6G, RAN, Open RAN, and beyond.",
  },
  {
    src: panel1,
    alt: "Panel discussion at Innovate UK BridgeAI",
    title: "Innovate UK BridgeAI Panel",
    caption: "Invited as a consultant to discuss accelerating AI deployment: integrating AI into businesses, improving systems rather than merely enhancing them, and applying AI with 5G and 6G communications across manufacturing and energy. Seated alongside the CEO of TIHG, an international 5G/6G and AI expert, and Innovate UK delegates.",
  },
  {
    src: presenting,
    alt: "Presenting in a technology conference room",
    title: "Technology Conference Presentation",
    caption: "Presenting an engineering innovation in decentralised healthcare crowdfunding, leveraging smart contracts for global medical research and treatments. The work led to a published research paper.",
  },
  {
    src: ceoDinner,
    alt: "Exclusive dinner with distinguished professionals and CEOs in London",
    title: "An Exclusive Dinner with Distinguished CEOs & Professionals, London",
    caption: "An exclusive dinner with some of the most distinguished professionals and CEOs in the UK, including top social scientist Dr. Sunday Epo, Paul, the CEO of Qwin Insights Limited, and a senior solutions architect and special advisor on robotics engineering.",
  },
  {
    src: peersHallway,
    alt: "With fellow professionals and researchers",
    title: "With Industry Peers",
    caption: "With the CTO of TISG (Technology Innovation Sustainability Group), a senior lecturer and professor in data science, machine learning and computer vision at the University of East London, a world-leading scientist in space and communication engineering from Manchester Metropolitan University, and the CTO and special advisor to the founder of Ayan Consulting.",
  },
  {
    src: microwaveWeek,
    alt: "With researchers at European Microwave Week, ExCeL London",
    title: "European Microwave Week, ExCeL London",
    caption: "With distinguished professionals from China, including a senior professor at a UK university seeking collaborative research, and a deep-tech specialist in computational space engineering.",
  },
  {
    src: manchesterMet,
    alt: "ASSET conference at Manchester Metropolitan University",
    title: "ASSET Conference, Manchester Metropolitan University",
    caption: "With the publicity team of the ASSET conference, a committee of experts from the international research community. Miracle serves on the technical planning committee as a technical expert. A senior director from Globacom Nigeria was also present.",
  },
  {
    src: dellExpo,
    alt: "At a technology expo with a Dell Technologies representative",
    title: "Technology Expo, with Dell Technologies",
    caption: "Discussing collaborative partnership with one of the senior team leads at Dell Technologies, amongst other industry partners.",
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
