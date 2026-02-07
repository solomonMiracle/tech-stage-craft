 import { motion } from "framer-motion";
 import { useInView } from "framer-motion";
 import { useRef } from "react";
 import { BookOpen, FileText, Newspaper, ExternalLink } from "lucide-react";
 
const publications = [
  {
    type: "Book",
    icon: BookOpen,
    title: "Agentic Intelligence: Security, Future & Governance",
    year: "2026",
    description: "Exploring autonomous systems, human-AI collaboration, and the evolving architecture of decision-making in modern societies.",
    link: "https://www.amazon.co.uk/Agentic-Intelligence-Security-Future-Governance/dp/B0GF48HJTF",
  },
  {
    type: "Conference Paper",
    icon: FileText,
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
           className="text-center mb-16"
         >
           <span className="text-sm font-medium text-accent uppercase tracking-widest">Publications</span>
           <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
             Research & Writing
           </h2>
          <div className="divider-red mx-auto mb-6" />
           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
             Contributing to academic and industry discourse on AI, blockchain, and the societal impact of emerging technologies.
           </p>
         </motion.div>
 
         {/* Featured Publications */}
         <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-12">
           {publications.map((pub, index) => (
            <motion.div
                key={pub.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="card-elevated p-8 group cursor-pointer"
                onClick={() => pub.link && window.open(pub.link, "_blank", "noopener,noreferrer")}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-accent/10 text-accent flex-shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                    <pub.icon size={28} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium px-2 py-1 bg-accent/10 text-accent rounded-full">
                        {pub.type}
                      </span>
                      <span className="text-sm text-muted-foreground">{pub.year}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors flex items-center gap-2">
                      {pub.title}
                      {pub.link && <ExternalLink size={16} className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />}
                    </h3>
                    {pub.venue && (
                      <p className="text-sm text-accent mb-2">{pub.venue}</p>
                    )}
                    <p className="text-muted-foreground leading-relaxed">
                      {pub.description}
                    </p>
                  </div>
                </div>
              </motion.div>
           ))}
         </div>
 
         {/* Articles */}
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={isInView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.5, delay: 0.4 }}
         >
           <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
             <Newspaper size={20} className="text-accent" />
             Featured Articles
           </h3>
           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {articles.map((article) => (
                <a
                  key={article.title}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 bg-card rounded-lg border border-border hover:border-accent/50 transition-colors group cursor-pointer block"
                >
                  <p className="text-sm text-accent mb-2">{article.outlet}</p>
                  <h4 className="font-medium text-foreground group-hover:text-accent transition-colors flex items-start gap-2">
                    {article.title}
                    <ExternalLink size={14} className="flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                </a>
              ))}
           </div>
         </motion.div>
       </div>
     </section>
   );
 };