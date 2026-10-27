import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import aboutPortrait from "@/assets/IMG_20251228_162551_946.jpg";

const facts = [
  { label: "Role", value: "Founder & CEO, VizionMinds Technology Group" },
  { label: "Focus", value: "Artificial intelligence, agentic systems, data sovereignty" },
  { label: "Education", value: "First Class Honours, Applied Computing — University of East London" },
  { label: "Membership", value: "British Computer Society (BCS)" },
  { label: "Recognition", value: "Africa Under 40 CEOs Award 2025" },
  { label: "Collaborations", value: "Universities across the UK, USA, and internationally" },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Content — same editorial style as the hero */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.05] mb-8 tracking-tight">
              The vision behind
              <br />
              the <span className="text-accent">voice.</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-5 max-w-xl">
              I'm a UK-based technology professional, researcher, and thought
              leader working at the intersection of{" "}
              <strong className="text-foreground font-semibold">artificial intelligence</strong>,{" "}
              <strong className="text-foreground font-semibold">agentic systems</strong>, and{" "}
              <strong className="text-foreground font-semibold">data sovereignty</strong>.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-5 max-w-xl">
              My work examines how intelligent systems are reshaping institutions,
              healthcare delivery, governance structures, and economic power
              across both developed and emerging markets. Through my companies
              and research, I focus on building practical, scalable solutions
              aligned with long-term economic and social value.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl">
              As <strong className="text-foreground font-semibold">Founder &amp; CEO of
              VizionMinds Technology Group</strong>, I lead a deep technology
              company building autonomous intelligence for resilient sensing and
              connectivity — with engineering teams in the UK and Nigeria.
            </p>

            {/* Fact sheet — clean dividers, no icon boxes */}
            <dl className="max-w-xl divide-y divide-border border-t border-b border-border">
              {facts.map((fact) => (
                <div key={fact.label} className="grid sm:grid-cols-3 gap-1 sm:gap-4 py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground pt-0.5">
                    {fact.label}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-foreground leading-relaxed">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <img
              src={aboutPortrait}
              alt="Miracle Agholor at a formal gathering of leaders"
              className="w-full h-auto object-cover rounded-2xl shadow-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
