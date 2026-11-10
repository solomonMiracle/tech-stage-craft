import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { EditorialCarousel } from "@/components/EditorialCarousel";
import { LaunchCountdown } from "@/components/LaunchCountdown";
import sovereignCover from "@/assets/book-sovereign-ai.jpg";
import consultingCover from "@/assets/book-evidence-based-consulting.jpg";
import agenticCover from "@/assets/book-agentic-intelligence.jpg";
import responsibleCover from "@/assets/book-responsible-innovation.jpg";

const books = [
  { title: "Sovereign AI", subtitle: "How Emerging Markets Can Profit from AI Without Giving Away Their Data", cover: sovereignCover, link: "https://www.amazon.co.uk/dp/B0HQWCJBQT", status: "Book Launch" },
  { title: "Evidence-Based Consulting", subtitle: "Turning Research into Executive Decisions", cover: consultingCover, link: "https://www.amazon.co.uk/dp/B0HQV699CW", status: "Book Launch" },
  { title: "Responsible Innovation", subtitle: "Engineering Trusted Digital Products for Emerging Markets", cover: responsibleCover, link: "https://www.amazon.co.uk/dp/B0HPTSN25N", status: "Published" },
  { title: "Agentic Intelligence", subtitle: "AI, Security, and the Future of Global Governance", cover: agenticCover, link: "https://www.amazon.co.uk/dp/B0GF48HJTF", status: "Published 2026" },
];

const publications = [
  {
    type: "Conference Paper",
    title: "Decentralized Healthcare Crowdfunding: Leveraging Smart Contracts for Global Medical Research and Treatment",
    year: "2024",
    venue: "IEEE Conference Proceedings",
    link: undefined as string | undefined,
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
    <section id="publications" className="py-24 lg:py-32 bg-background" ref={ref}>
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

        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-6">
          Books
        </h3>
        <LaunchCountdown />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mb-20">
          {books.map((book, index) => (
            <motion.a
              key={book.title}
              href={book.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="overflow-hidden rounded-sm shadow-lg">
                <img
                  src={book.cover}
                  alt={`Cover of ${book.title} by Miracle Agholor`}
                  loading="lazy"
                  width={533}
                  height={800}
                  className="aspect-[2/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <span className="mt-5 block text-xs font-semibold uppercase tracking-widest text-accent">{book.status}</span>
              <h4 className="mt-2 text-lg font-bold text-foreground group-hover:text-accent transition-colors">{book.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{book.subtitle}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                View on Amazon <ArrowUpRight size={16} />
              </span>
            </motion.a>
          ))}
        </div>

        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Research
        </h3>
        <div className="border-t border-border mb-16">
          {publications.map((pub, index) => (
            <motion.a
              key={pub.title}
              href={pub.link}
              target={pub.link ? "_blank" : undefined}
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

        {/* Featured Articles, editorial rows */}
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Featured Articles
        </h3>
        <EditorialCarousel
          label="Featured articles"
          itemClassName="basis-full md:basis-1/2"
          items={articles.map((article) => ({
            key: article.title,
            content: <a
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="block text-sm font-medium text-accent mb-5">
                {article.outlet}
              </span>
              <h4 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors leading-relaxed">
                {article.title}
              </h4>
              <ArrowUpRight size={20} className="text-muted-foreground group-hover:text-accent transition-colors mt-5" />
            </a>,
          }))}
        />
      </div>
    </section>
  );
};
