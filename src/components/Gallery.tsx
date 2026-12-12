import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EditorialCarousel } from "@/components/EditorialCarousel";
import euMWTalk from "@/assets/file_000000005b98820abf4c5ddf2b73478b.png";
import panel1 from "@/assets/IMG-20261026-WA0023.jpg";
import presenting from "@/assets/61497.png";
import ceoDinner from "@/assets/IMG_20261007_165250_412.jpg";
import peersHallway from "@/assets/IMG-20260713-WA0063.jpg";
import microwaveWeek from "@/assets/IMG_20261009_080849_284.jpg";
import manchesterMet from "@/assets/IMG-20260803-WA0025.jpg";
import keynote from "@/assets/IMG-20260818-WA0011.jpg";
import dellExpo from "@/assets/IMG_20251112_165255_280.jpg";
import vxAward from "@/assets/vx_award_asset_council.jpg";
import vxCertificate from "@/assets/vx_certificate_distinction.jpg";
import vxKeynote from "@/assets/vx_summit_keynote.jpg";
import vxStage from "@/assets/vx_summit_stage.jpg";

const moments = [
  {
    src: vxAward,
    alt: "Receiving an award from ASSET Council on stage at the VX International Tech Conference",
    title: "Recognition from ASSET Council",
    caption: "ASSET Council presented the Certificate of Distinction in Innovation, Entrepreneurship & Technology Leadership, recognising the founding of VX International, the conference where Miracle delivered the closing keynote on 10 December 2026.",
  },
  {
    src: vxCertificate,
    alt: "ASSET Council Certificate of Distinction in Innovation, Entrepreneurship and Technology Leadership presented to Miracle Agholor",
    title: "Certificate of Distinction, ASSET Council",
    caption: "Conferred by ASSET Council (Adaptive and Sustainable Science, Engineering & Technology) following independent assessment by its Recognition Panel, in recognition of distinguished contributions to technology innovation, entrepreneurial leadership and the development of an international technology and innovation platform. Recognition date 10 December 2026, Manchester, United Kingdom.",
  },
  {
    src: vxKeynote,
    alt: "Delivering the final keynote at the VX International Tech Conference",
    title: "VX International Tech Conference Keynote",
    caption: "Delivering the final keynote on building what people can trust, presented as Founder and CEO of VizionMinds Technology Group at the VX Tech Summit in Manchester on 10 December 2026.",
  },
  {
    src: vxStage,
    alt: "Speaking on the VX International Tech Conference stage",
    title: "On the VX International Stage",
    caption: "Speaking on trust as the deciding factor in adoption: innovation that people do not trust is innovation they never use.",
  },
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
    caption: "Invited as a consultant to discuss accelerating AI deployment: integrating AI into businesses, improving systems rather than merely enhancing them, and applying AI with 5G and 6G communications across manufacturing and energy. Seated alongside the CEO of TISG, an international 5G/6G and AI expert, and Innovate UK delegates.",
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
    caption: "An exclusive dinner with some of the most distinguished professionals and CEOs in the UK, including Dr. Sunday Ekpo of Manchester Metropolitan University, Paul, the CEO of Qwin Insights Limited, and a senior solutions architect and special advisor on robotics engineering.",
  },
  {
    src: peersHallway,
    alt: "With fellow professionals and researchers",
    title: "With Industry Peers",
    caption: "With the CTO of TISG (Technology Innovation Sustainability Group), a senior lecturer and professor in data science, machine learning and computer vision at the University of East London, a world-leading scientist in space and communication engineering from Manchester Metropolitan University, and the CTO and special advisor to the founder of Anya Consulting.",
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
    <section id="moments" className="py-24 lg:py-32 bg-secondary" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">In the Field</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-card-foreground mt-4 mb-6">
            Photo Gallery
          </h2>
          <div className="divider-red mx-auto mb-6" />
          <p className="text-lg text-card-foreground/70 max-w-2xl mx-auto">
            Keynotes and panels, dinners with CEOs and professors, conferences and
            collaborations, real moments from the journey.
          </p>
        </motion.div>

        <EditorialCarousel
          label="Photo gallery"
          itemClassName="basis-full md:basis-1/2 lg:basis-1/3"
          items={moments.map((moment) => ({
            key: moment.title,
            content: <figure className="group">
              <div className="overflow-hidden">
                <img
                  src={moment.src}
                  alt={moment.alt}
                  loading="eager"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <figcaption className="pt-5">
                <h3 className="text-lg font-semibold text-card-foreground mb-3">
                  {moment.title}
                </h3>
                <p className="text-sm text-card-foreground/70 leading-relaxed">
                  {moment.caption}
                </p>
              </figcaption>
            </figure>,
          }))}
        />
      </div>
    </section>
  );
};
