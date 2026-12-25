import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import speakingImage from "@/assets/IMG-20261026-WA0023.jpg";

const speakingTopics = [
  "The Future of Agentic Intelligence",
  "AI Governance & Ethical System Design",
  "Technological Sovereignty for Emerging Markets",
  "Blockchain Applications in Healthcare",
  "AI-Enhanced Agricultural Food Production",
  "Digital Transformation Strategies",
  "Human-AI Collaboration Frameworks",
];

const mediaAppearances = [
  {
    outlet: "Channels TV",
    topic: "AI & Data-Driven Innovation",
    link: "https://www.linkedin.com/posts/miracleagholor-tech_artificial-intelligence-and-the-future-of-activity-7425837007861485568-RCbn?utm_source=share&utm_medium=member_desktop&rcm=ACoAACR7SEIBCSybBNh_k4aCmAJYjBVxVfGJXkw",
  },
];

export const Speaking = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="speaking" className="py-24 lg:py-32 bg-background" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 lg:items-start gap-12 lg:gap-20">
          {/* Content, same editorial style as the hero */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-accent uppercase tracking-widest">Speaking</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mt-4 mb-8 tracking-tight">
              Keynotes that move
              <br />
              the <span className="text-accent">room.</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              I engage with conferences, academic forums, and media discussions,
              providing analysis on artificial intelligence, applied innovation,
              and the societal implications of emerging technologies, with
              particular focus on Africa and underrepresented regions.
            </p>

            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Speaking Topics
            </h3>
            <ul className="border-t border-border mb-10">
              {speakingTopics.map((topic) => (
                <li
                  key={topic}
                  className="py-3 border-b border-border text-foreground font-medium"
                >
                  {topic}
                </li>
              ))}
            </ul>

            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Speaking and Service
            </h3>
            <ul className="border-t border-border mb-10">
              {[
                "Keynote speaker, ASSET 2026",
                "Steering and technical programme committee member, session co-chair and peer reviewer, ASSET 2026",
                "Innovator Award, ASSET 2026",
              ].map((item) => <li key={item} className="py-3 border-b border-border text-foreground font-medium">{item}</li>)}
            </ul>

            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Media Appearances
            </h3>
            <div className="border-t border-border mb-10">
              {mediaAppearances.map((appearance) => (
                <a
                  key={appearance.topic}
                  href={appearance.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 border-b border-border"
                >
                  <div>
                    <p className="font-medium text-foreground group-hover:text-accent transition-colors">
                      {appearance.topic}
                    </p>
                    <p className="text-sm text-muted-foreground">{appearance.outlet}</p>
                  </div>
                  <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0" />
                </a>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="btn-primary">
                Book for Speaking
              </a>
            </div>
          </motion.div>

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:sticky lg:top-24"
          >
            <img
              src={speakingImage}
              alt="Miracle Agholor on the panel at Innovate UK BridgeAI"
              className="w-full aspect-[4/3] object-cover rounded-2xl shadow-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
