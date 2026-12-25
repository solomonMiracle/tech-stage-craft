import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const facts = [
  { label: "Role", value: "Engineering Manager and Technical Consultant, AI Systems; Founder, VizionMinds Technology Group" },
  { label: "TISG Role", value: "Engineering Manager and Technical Consultant, AI Systems, TISG Ltd" },
  { label: "Alliance Leadership", value: "Founder and Global Coordinator, ASSET VIZION ALLIANCE" },
  { label: "Focus", value: "Agentic AI, 6G/IoT systems, AI governance" },
  { label: "Education", value: "First Class Honours, Applied Computing, University of East London; Higher National Diploma, Computer Engineering, Delta State Polytechnic, Nigeria, 2014 to 2016; National Diploma, Computer Engineering, Delta State Polytechnic, Nigeria, 2011 to 2013" },
  { label: "Research", value: "Research Sub-team Lead, Communication and Space Systems Engineering Research Team, Manchester Metropolitan University, 2026 to present; ORCID 0009-0001-0046-9883" },
  { label: "Membership", value: "Member of the British Computer Society (MBCS)" },
  { label: "Recognition", value: "Africa Under 40 CEOs Award 2025; ASSET Council Certificate of Distinction in Innovation, Entrepreneurship & Technology Leadership 2026" },
  { label: "Standards", value: "Member, IEEE P3718 Multidisciplinary Expert Team on Hardware Security Ratings, Assessment and Assurance Framework" },
  { label: "Collaborations", value: "Universities across the UK, USA, and internationally" },
  { label: "Consulting", value: "Independent consulting expert and AI engineer advising organizations on AI, agentic systems, secure infrastructure, and data sovereignty" },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary" ref={ref}>
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-card-foreground leading-[1.05] mb-8 tracking-tight">
              The vision behind
              <br />
              the <span className="text-primary">voice.</span>
            </h2>

            <p className="text-lg text-card-foreground/70 leading-relaxed mb-5">
              I'm a UK-based AI engineer, consultant and researcher working on{" "}
              <strong className="text-card-foreground font-semibold">agentic AI</strong>,{" "}
              <strong className="text-card-foreground font-semibold">6G/IoT systems</strong> and{" "}
              <strong className="text-card-foreground font-semibold">AI governance</strong>.
            </p>
            <p className="text-lg text-card-foreground/70 leading-relaxed mb-5">
              My work examines how intelligent systems are reshaping institutions,
              healthcare delivery, governance structures, and economic power
              across both developed and emerging markets. Through my companies
              and research, I focus on building practical, scalable solutions
              aligned with long-term economic and social value.
            </p>
            <p className="text-lg text-card-foreground/70 leading-relaxed mb-10">
              As <strong className="text-card-foreground font-semibold">Founder &amp; CEO of
              VizionMinds Technology Group</strong>, I lead a deep technology
              company building autonomous intelligence for resilient sensing and
              connectivity, with engineering teams in the UK and Nigeria.
            </p>

            <p className="text-lg text-card-foreground/70 leading-relaxed mb-10">
              As <strong className="text-card-foreground font-semibold">Founder and Global Coordinator of ASSET VIZION ALLIANCE</strong>,
              I provide founding leadership, strategic direction and overall coordination.
              My responsibilities include coordinating its academic, technical and advisory
              bodies, convening the Global Steering Committee, supporting institutional
              partnerships and international development, and encouraging research and
              innovation programmes.{" "}
              <a
                href="https://vizionalliance.org/governance"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Explore the Alliance’s governance
              </a>
              .
            </p>

            {/* Fact sheet, clean dividers, no icon boxes */}
            <dl className="divide-y divide-card-foreground/15 border-t border-b border-card-foreground/15 text-left">
              {facts.map((fact) => (
                <div key={fact.label} className="grid sm:grid-cols-3 gap-1 sm:gap-4 py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-widest text-card-foreground/70 pt-0.5">
                    {fact.label}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-card-foreground leading-relaxed">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
