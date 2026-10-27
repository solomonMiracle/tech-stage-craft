import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import panel1 from "@/assets/IMG-20261026-WA0023.jpg";
import conferenceHall from "@/assets/IMG_20261026_132528_507.jpg";
import microwaveWeek from "@/assets/IMG_20261009_080849_284.jpg";
import ceoDinner from "@/assets/IMG_20261007_165250_412.jpg";
import lateNight from "@/assets/IMG_20260919_180813_717.jpg";
import committee from "@/assets/IMG-20260818-WA0011.jpg";
import lectern from "@/assets/IMG-20260803-WA0019.jpg";
import presenting from "@/assets/61497.png";
import dellExpo from "@/assets/IMG_20251112_165255_280.jpg";
import formalSeated from "@/assets/IMG_20251228_162551_946.jpg";
import pinstripePortrait from "@/assets/IMG_20260114_233349_287_1.png";
import streetPortrait from "@/assets/IMG-20260816-WA0018.jpg";
import euMWTalk from "@/assets/file_000000005b98820abf4c5ddf2b73478b.png";
import peersHallway from "@/assets/IMG-20260713-WA0063.jpg";
import assetGroupWide from "@/assets/IMG-20260730-WA0066.jpg";
import assetGroupFive from "@/assets/IMG-20260730-WA0088.jpg";
import assetGroupFour from "@/assets/IMG-20260730-WA0095.jpg";
import manchesterMet from "@/assets/IMG-20260803-WA0025.jpg";
import micSession1 from "@/assets/IMG-20260818-WA0010.jpg";
import micSession2 from "@/assets/IMG-20260818-WA0011-2.jpg";

const moments = [
  {
    src: euMWTalk,
    alt: "Presenting AI research at EuMW 2026",
    title: "On Stage — EuMW 2026",
    caption: "Presenting AI-engine research for green hybrid RF-FSO subsystems to a full house at European Microwave Week.",
  },
  {
    src: panel1,
    alt: "Panel discussion at Innovate UK BridgeAI",
    title: "On the Panel — Innovate UK BridgeAI",
    caption: "Discussing the acceleration of AI deployment alongside industry leaders at the UK's national innovation agency.",
  },
  {
    src: lectern,
    alt: "Presenting at a lectern",
    title: "Commanding the Room",
    caption: "Delivering a presentation on deep technology and how businesses can harness it for real impact.",
  },
  {
    src: presenting,
    alt: "Presenting to an audience in a technology conference room",
    title: "Teaching & Presenting",
    caption: "Breaking down complex technology for audiences — from conference rooms to lecture halls.",
  },
  {
    src: micSession1,
    alt: "Speaking into the microphone at a conference session",
    title: "Holding the Mic",
    caption: "Leading a conference session — where research meets the people who will put it to work.",
  },
  {
    src: micSession2,
    alt: "Engaging the audience during a talk",
    title: "In Full Flow",
    caption: "Engaging the room on artificial intelligence, communications systems, and the future of deep tech.",
  },
  {
    src: ceoDinner,
    alt: "Dinner with CEOs and professors",
    title: "At the Table with CEOs & Professors",
    caption: "Over dinner in London — the conversations where deep tech meets business strategy and partnerships are born.",
  },
  {
    src: peersHallway,
    alt: "Standing with fellow professionals and researchers",
    title: "Among Peers",
    caption: "With fellow professionals and researchers — building the relationships that move industries forward.",
  },
  {
    src: microwaveWeek,
    alt: "With researchers at European Microwave Week",
    title: "With Researchers — European Microwave Week",
    caption: "Standing with fellow researchers at ExCeL London, advancing work in RF, radar, and sensing technologies.",
  },
  {
    src: manchesterMet,
    alt: "With the ASSET conference community at Manchester Metropolitan University",
    title: "ASSET Conference — Manchester Metropolitan University",
    caption: "With the international research community at the ASSET conference on adaptive and sustainable engineering.",
  },
  {
    src: assetGroupWide,
    alt: "With ASSET conference delegates",
    title: "With ASSET Delegates",
    caption: "Connecting with engineers, academics, and innovators from across continents at the ASSET conference.",
  },
  {
    src: assetGroupFive,
    alt: "With colleagues at the ASSET conference",
    title: "Global Collaboration",
    caption: "Alongside collaborators from universities and industry — locally in the UK, in the USA, and internationally.",
  },
  {
    src: assetGroupFour,
    alt: "With fellow ASSET conference attendees",
    title: "Building Bridges",
    caption: "Forging partnerships between research institutions and the businesses that need their breakthroughs.",
  },
  {
    src: committee,
    alt: "Speaking in a committee session",
    title: "Before the Committee",
    caption: "Speaking on the technologies and policies that will shape institutions in the decade ahead.",
  },
  {
    src: conferenceHall,
    alt: "Audience at a BridgeAI conference",
    title: "Where Ideas Meet Audiences",
    caption: "At BridgeAI: Accelerating AI Deployment — engaging with the people turning research into reality.",
  },
  {
    src: dellExpo,
    alt: "At a technology expo with a Dell Technologies representative",
    title: "At the Technology Expo",
    caption: "With industry partners at a leading technology expo — where enterprise innovation meets deep tech.",
  },
  {
    src: formalSeated,
    alt: "Seated in a gray suit at a formal event",
    title: "In the Room Where It Happens",
    caption: "At a formal gathering of leaders and decision-makers — representing the future of African and global technology.",
  },
  {
    src: streetPortrait,
    alt: "Outdoor portrait in a gray suit",
    title: "The Public Figure",
    caption: "Carrying the mission beyond the stage — into the streets, the boardrooms, and the communities.",
  },
  {
    src: pinstripePortrait,
    alt: "Formal portrait in a navy pinstripe suit",
    title: "The Portrait",
    caption: "Founder, author, and speaker — a portrait of the resolve behind the work.",
  },
  {
    src: lateNight,
    alt: "Working late into the night",
    title: "The Nights Nobody Sees",
    caption: "Behind every keynote and every award — countless late nights building, writing, and pushing for impact.",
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
