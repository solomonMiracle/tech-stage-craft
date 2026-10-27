import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const publications = [
  {
    type: "Book",
    title: "Agentic Intelligence: Security, Future & Governance",
    year: "2026",
    description: "Exploring autonomous systems, human-AI collaboration, and the evolving architecture of decision-making in modern societies.",
    link: "https://www.amazon.co.uk/Agentic-Intelligence-Security-Future-Governance/dp/B0GF48HJTF",
  },
  {
    type: "Conference Paper",
    title: "Decentralized Healthcare Crowdfunding: Leveraging Smart Contracts for Global Medical Research and Treatment",
    year: "2024",
    venue: "IEEE Conference Proceedings",
    description: "Peer-reviewed research examining blockchain technology and its real-world applications in healthcare.",
  },
];

const articles = [
  {
    title: "Designing AI for People: Miracle Agholor on Responsibility and Innovation Across Continents",
    outlet: "BusinessDay",
    link: "https://businessday.ng/bd-weekender/article/designing-ai-for-people-miracle-agholor-on-responsibility-and-innovation-across-continents/",
  },
  {
    title: "How Blockchain Can Safeguard Finances and Strengthen Banks",
    outlet: "Daily Trust",
    link: "https://dailytrust.com/how-blockchain-can-safeguard-finances-and-strengthen-banks/",
  },
  {
    title: "Miracle Agholor on AI Accountability and Africa's Digital Future",
    outlet: "AFL Magazine",
    link: "https://aflmagazine.com/miracle-agholor-on-ai-accountability-and-africas-digital-future/",
  },
];

export const Publications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="publications" className="py-24 lg:py-32 bg-secondary" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="text-sm font-medium text-accent uppercase tracking-widest">Publications</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mt-4 mb-6 tracking-tight">
            Research &amp; Writing
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Contributing to academic and industry discourse on AI, blockchain,
            and the societal impact of emerging technologies.
          </p>
        </motion.div>

        {/* Books & Papers — editorial rows */}
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Books &amp; Research
        </h3>
        <div className="border-t border-border mb-16">
          {publications.map((pub, index) => (
            <motion.a
              key={pub.title}
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.08 }}
              className="group grid sm:grid-cols-12 gap-2 sm:gap-6 py-7 border-b border-border px-2 sm:px-4 hover:bg-card transition-colors duration-300"
            >
              <span className="sm:col-span-2 text-sm text-muted-foreground pt-1">
                {pub.type} · {pub.year}
              </span>
              <div className="sm:col-span-9">
                <h4 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors mb-2">
                  {pub.title}
                </h4>
                {pub.venue && (
                  <p className="text-sm font-medium text-accent mb-2">{pub.venue}</p>
                )}
                <p className="text-muted-foreground leading-relaxed">{pub.description}</p>
              </div>
              <ArrowUpRight size={20} className="hidden sm:block sm:col-span-1 justify-self-end text-muted-foreground group-hover:text-accent transition-colors mt-1" />
            </motion.a>
          ))}
        </div>

        {/* Featured Articles — editorial rows */}
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Featured Articles
        </h3>
        <div className="border-t border-border">
          {articles.map((article, index) => (
            <motion.a
              key={article.title}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.25 + index * 0.08 }}
              className="group grid sm:grid-cols-12 gap-2 sm:gap-6 py-6 border-b border-border px-2 sm:px-4 hover:bg-card transition-colors duration-300"
            >
              <span className="sm:col-span-2 text-sm font-medium text-accent pt-1">
                {article.outlet}
              </span>
              <h4 className="sm:col-span-9 text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                {article.title}
              </h4>
              <ArrowUpRight size={20} className="hidden sm:block sm:col-span-1 justify-self-end text-muted-foreground group-hover:text-accent transition-colors mt-1" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
