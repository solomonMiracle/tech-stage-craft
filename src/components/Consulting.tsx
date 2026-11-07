import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const engagements = [
  {
    title: "AI and Agentic System Advisory",
    description:
      "Architecture reviews, delivery roadmaps, and oversight models for autonomous systems moving into production.",
  },
  {
    title: "Technology Due Diligence",
    description:
      "Independent technical assessment of AI claims, platforms, and engineering risk for investors, boards, and acquirers.",
  },
  {
    title: "Data Sovereignty and Governance",
    description:
      "Policies and system designs that keep institutional data under your control while still enabling innovation.",
  },
  {
    title: "Secure Systems and Hardware Trust",
    description:
      "Guidance on hardware security ratings, assessment practice, and supply chain assurance aligned with IEEE P3718.",
  },
  {
    title: "Applied Research and Innovation",
    description:
      "Structured pilots, funding ready proposals, and university collaborations that turn research into deployable systems.",
  },
  {
    title: "Digital Transformation",
    description:
      "Practical adoption strategies that reduce cost, raise resilience, and keep your people in control of the systems.",
  },
];

const clients = [
  "Enterprises and technology operators",
  "Public institutions and regulators",
  "Investors, funds, and acquirers",
  "Universities and research consortia",
];

const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "A short conversation to understand the decision you face and the constraints around it.",
  },
  {
    step: "02",
    title: "Scoped Proposal",
    description:
      "A written scope with deliverables, timeline, and fees. Clear boundaries before work begins.",
  },
  {
    step: "03",
    title: "Delivery and Handover",
    description:
      "Reviews, workshops, and documentation your team can act on once the engagement ends.",
  },
];

export const Consulting = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="consulting" className="py-24 lg:py-32 bg-secondary" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              Consulting
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-card-foreground mt-4 mb-8 tracking-tight">
              Counsel from an
              <br />
              AI <span className="text-primary">engineer.</span>
            </h2>

            <p className="text-lg text-card-foreground/70 leading-relaxed mb-5">
              Alongside my work as{" "}
              <strong className="text-card-foreground font-semibold">
                Founder &amp; CEO of VizionMinds Technology Group
              </strong>
              , I work as an{" "}
              <strong className="text-card-foreground font-semibold">
                independent consulting expert and AI engineer
              </strong>
              . Organizations engage me when they need a clear technical read
              on artificial intelligence, agentic systems, secure
              infrastructure, and data sovereignty.
            </p>
            <p className="text-lg text-card-foreground/70 leading-relaxed mb-10">
              I advise boards, engineering leaders, investors, and research
              teams. Engagements are scoped tightly, delivered with written
              findings, and designed so your team can carry the work forward
              without me.
            </p>

            <div className="border-t border-card-foreground/15">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-card-foreground/70 pt-6 pb-4">
                Who engages me
              </h3>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                {clients.map((client) => (
                  <li
                    key={client}
                    className="text-sm text-card-foreground leading-relaxed flex items-baseline gap-3"
                  >
                    <span className="h-px w-6 bg-primary/70 flex-shrink-0 translate-y-[-0.45rem]" />
                    {client}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <a href="#contact" className="btn-primary">
                Request a Consultation
              </a>
              <a
                href="mailto:miracle.agholor@viziontechnology.com"
                className="btn-outline-dark"
              >
                Email Directly
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-3xl sm:text-4xl font-extrabold text-card-foreground mb-5">
              Areas of Advice
            </h3>
            <p className="text-lg text-card-foreground/70 leading-relaxed mb-8">
              Each engagement begins with your decision, not with a product.
            </p>
            <div className="border-t border-card-foreground/15">
              {engagements.map((area, index) => (
                <div
                  key={area.title}
                  className="py-6 px-1 border-b border-card-foreground/15 last:border-b-0"
                >
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-sm font-semibold text-card-foreground/50 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-bold text-card-foreground">
                      {area.title}
                    </h3>
                  </div>
                  <p className="text-card-foreground/70 leading-relaxed pl-9">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 lg:mt-28 border-t border-card-foreground/15 pt-10"
        >
          <div className="flex items-end justify-between gap-6 mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-card-foreground tracking-tight">
              How engagements run
            </h3>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              Start a conversation <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-x-10 gap-y-8">
            {process.map((item) => (
              <div key={item.step} className="border-t border-card-foreground/15 pt-5">
                <span className="text-sm font-semibold text-primary tabular-nums">
                  {item.step}
                </span>
                <h4 className="text-lg font-bold text-card-foreground mt-2 mb-2">
                  {item.title}
                </h4>
                <p className="text-card-foreground/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
