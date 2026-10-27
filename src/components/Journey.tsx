import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mic, Podcast, Presentation, Award, GraduationCap, Rocket } from "lucide-react";

const milestones = [
  {
    icon: Rocket,
    title: "The Journey Begins",
    description:
      "Started with a First Class Honours degree in Applied Computing from the University of East London — and a conviction that technology should serve people, institutions, and entire economies.",
  },
  {
    icon: Presentation,
    title: "Stages & Keynotes",
    description:
      "From academic forums to international conferences, I've delivered keynotes and presentations on AI, agentic systems, and the future of technology to audiences across continents.",
  },
  {
    icon: Podcast,
    title: "Podcasts & Media",
    description:
      "Hosted and featured on numerous podcasts and broadcast media — including Channels TV — breaking down complex technology for millions of listeners and viewers.",
  },
  {
    icon: GraduationCap,
    title: "University Collaborations",
    description:
      "Collaborating with universities across the UK, the USA, and internationally — bridging academic research and real-world application of deep technology.",
  },
  {
    icon: Award,
    title: "Africa Under 40 CEOs Award",
    description:
      "Recognised in 2025 among Africa's most impactful young chief executives — a milestone honouring innovation, leadership, and building businesses that prosper.",
  },
  {
    icon: Mic,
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
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-accent uppercase tracking-widest">My Story</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            The Innovative Journey
          </h2>
          <div className="divider-red mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From lecture halls to keynote stages, from research labs to boardrooms — 
            a journey defined by curiosity, courage, and the belief that technology 
            can rewrite what's possible.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {milestones.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="card-elevated p-8 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/30 mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                <item.icon size={26} />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
