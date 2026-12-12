import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const milestones = [
  {
    title: "The Journey Begins",
    description:
      "Started with a First Class Honours degree in Applied Computing from the University of East London, and a conviction that technology should serve people, institutions, and entire economies.",
  },
  {
    title: "Stages & Keynotes",
    description:
      "From academic forums to international conferences, I've delivered keynotes and presentations on AI, agentic systems, and the future of technology to audiences across continents.",
  },
  {
    title: "Podcasts & Media",
    description:
      "Hosted and featured on numerous podcasts and broadcast media, including Channels TV, breaking down complex technology for millions of listeners and viewers.",
  },
  {
    title: "University Collaborations",
    description:
      "Collaborating with universities across the UK, the USA, and internationally, bridging academic research and real-world application of deep technology.",
  },
  {
    title: "Africa Under 40 CEOs Award",
    description:
      "Recognised in 2025 among Africa's most impactful young chief executives, a milestone honouring innovation, leadership, and building businesses that prosper.",
  },
  {
    title: "IEEE Standards Work",
    description:
      "I serve on the IEEE P3718 Multidisciplinary Expert Team on Hardware Security Ratings, Assessment and Assurance Framework, part of the special working group defining how hardware security is measured, assessed, and trusted worldwide.",
  },
  {
    title: "VX International & ASSET Council Recognition",
    description:
      "Founded VX International, a technology conference connecting engineers, researchers and founders, and was conferred the ASSET Council Certificate of Distinction in Innovation, Entrepreneurship & Technology Leadership at the VX Tech Summit in Manchester on 10 December 2026.",
  },
  {
    title: "The Voice Continues",
    description:
      "Today, I write books that disrupt the technology ecosystem, lead a deep technology company, and speak wherever the future of intelligence is being decided.",
  },
];

export const Journey = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="journey" className="py-24 lg:py-32" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="text-sm font-medium text-accent uppercase tracking-widest">My Story</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mt-4 mb-6 tracking-tight">
            The Innovative Journey
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From lecture halls to keynote stages, from research labs to
            boardrooms, a journey defined by curiosity, courage, and the belief
            that technology can rewrite what's possible.
          </p>
        </motion.div>

        {/* Timeline, clean editorial rows, no icon boxes */}
        <div className="border-t border-border max-w-4xl">
          {milestones.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.05 + index * 0.06 }}
              className="group grid sm:grid-cols-12 gap-2 sm:gap-6 py-7 border-b border-border px-2 sm:px-4 hover:bg-card transition-colors duration-300"
            >
              <span className="sm:col-span-1 text-sm font-semibold text-muted-foreground/60 tabular-nums pt-1">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="sm:col-span-4 text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                {item.title}
              </h3>
              <p className="sm:col-span-7 text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
