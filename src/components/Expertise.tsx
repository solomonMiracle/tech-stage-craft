import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const expertiseAreas = [
  {
    title: "Artificial Intelligence",
    description: "Research and application of AI systems, including autonomous decision-making architectures and human-AI collaboration frameworks.",
  },
  {
    title: "Agentic Systems",
    description: "Designing intelligent agents that can reason, plan, and act autonomously while maintaining human oversight and control.",
  },
  {
    title: "Blockchain Technology",
    description: "Developing decentralized solutions including smart contracts for healthcare crowdfunding and institutional applications.",
  },
  {
    title: "Data Sovereignty",
    description: "Advocating for technological sovereignty and responsible data governance, particularly for underrepresented regions.",
  },
  {
    title: "Digital Transformation",
    description: "Guiding organizations through technology adoption strategies that drive economic development and institutional efficiency.",
  },
  {
    title: "Applied Innovation",
    description: "Building practical, scalable technology solutions across sectors including agriculture, healthcare, and finance.",
  },
  {
    title: "Communications & Space Systems",
    description: "Space system engineering, satellite-derived analytics, and resilient next-generation network architectures.",
  },
  {
    title: "Energy Sector",
    description: "Intelligent sensing and autonomous systems for energy infrastructure resilience and monitoring.",
  },
  {
    title: "Health Sector",
    description: "AI-driven healthcare delivery, decentralized medical research funding, and health data systems.",
  },
  {
    title: "Defense Sector",
    description: "Secure autonomous systems, radar imaging, and sensing technologies for defense applications.",
  },
  {
    title: "Hardware Security",
    description: "Contributing to the IEEE P3718 framework on hardware security ratings, assessment, and assurance as part of the multidisciplinary expert team.",
  },
  {
    title: "Agriculture Sector",
    description: "AI-enhanced agricultural food production and digital twin models for crops and farming operations.",
  },
];

export const Expertise = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="expertise" className="py-24 lg:py-32" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="text-sm font-medium text-accent uppercase tracking-widest">Expertise</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mt-4 mb-6 tracking-tight">
            Areas of Focus
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Combining technical depth with strategic vision to address complex
            challenges at the intersection of technology, governance, and society.
          </p>
        </motion.div>

        {/* Clean editorial list, numbered rows, no icon boxes */}
        <div className="border-t border-border">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.05 + index * 0.04 }}
              className="group grid sm:grid-cols-12 gap-2 sm:gap-6 py-6 border-b border-border hover:bg-card transition-colors duration-300 px-2 sm:px-4"
            >
              <span className="sm:col-span-1 text-sm font-semibold text-muted-foreground/60 tabular-nums pt-1">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="sm:col-span-4 text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                {area.title}
              </h3>
              <p className="sm:col-span-7 text-muted-foreground leading-relaxed">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
