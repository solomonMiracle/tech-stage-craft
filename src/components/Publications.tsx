import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Fingerprint, FlaskConical, GraduationCap, Linkedin } from "lucide-react";
import { EditorialCarousel } from "@/components/EditorialCarousel";
import { LaunchCountdown } from "@/components/LaunchCountdown";
import { Button } from "@/components/ui/button";
import sovereignCover from "@/assets/book-sovereign-ai.jpg";
import consultingCover from "@/assets/book-evidence-based-consulting.jpg";
import agenticCover from "@/assets/book-agentic-intelligence.jpg";
import responsibleCover from "@/assets/book-responsible-innovation.jpg";

type Book = {
  title: string;
  subtitle: string;
  cover?: string;
  link: string;
  status: string;
};

const books: Book[] = [
  { title: "Sovereign AI", subtitle: "How Emerging Markets Can Profit from AI Without Giving Away Their Data", cover: sovereignCover, link: "https://www.amazon.co.uk/dp/B0HQWCJBQT", status: "Published 2026" },
  { title: "Evidence-Based Consulting", subtitle: "Turning Research into Executive Decisions", cover: consultingCover, link: "https://www.amazon.co.uk/dp/B0HQV699CW", status: "Published 2026" },
  { title: "Responsible Innovation", subtitle: "Engineering Trusted Digital Products for Emerging Markets", cover: responsibleCover, link: "https://www.amazon.co.uk/dp/B0HPTSN25N", status: "Published" },
  { title: "Agentic Intelligence", subtitle: "AI, Security, and the Future of Global Governance", cover: agenticCover, link: "https://www.amazon.co.uk/dp/B0GF48HJTF", status: "Published 2026" },
  { title: "The Deep Tech Advisor", subtitle: "How Engineers and Scientists Turn Research into Strategic Consulting", link: "https://www.amazon.co.uk/s?k=The+Deep+Tech+Advisor+Miracle+Agholor", status: "Published" },
];

type Publication = {
  type: string;
  title: string;
  year: string;
  venue: string;
  link?: string;
  authors?: string;
  description?: string;
};

const publications: Publication[] = [
  {
    type: "Accepted for publication",
    title: "AI for FR3 6G Network Resilience: Multi-RAT Handover and Rain-Cell Tracking",
    year: "",
    venue: "Telecom",
    authors: "M. Agholor et al. · First author",
  },
  {
    type: "Conference Paper",
    title: "Green Radio Frequency–Free-Space Optics Subsystem Design Considerations for Energy-Aware 5G/6G Satellite-Cellular-Wi-Fi Applications",
    year: "2026",
    venue: "IEEE APCCAS 2026",
    link: "https://doi.org/10.1109/APCCAS64421.2026.11831563",
    authors: "M. Agholor et al. · Co-author",
  },
  {
    type: "Journal Article",
    title: "AI-Enabled Wake Scheduling for Low-Power IoT Devices: Simulated Benchmarks for Event-Driven NB-IoT Traffic and Beam-Sweep Paging",
    year: "2026",
    venue: "Telecom (MDPI) 7(6):157",
    link: "https://doi.org/10.3390/telecom7060157",
    authors: "M. Agholor et al.",
  },
  {
    type: "Journal Article",
    title: "Wireless Power Transfer Scheduling and Aperture Sharing for FR3 Ultra-Massive MIMO 6G Base Stations: A Reproducible Benchmark of Heuristic and Learning-Based Policies",
    year: "2026",
    venue: "Telecom (MDPI) 7(6):153",
    link: "https://doi.org/10.3390/telecom7060153",
    authors: "M. Agholor et al.",
  },
  {
    type: "Preprint",
    title: "AI-Enabled Security Benchmarks for FR3 Ultra-Massive MIMO 6G IoT Networks: Network Intrusion Detection and Angle-of-Arrival Spoofing Detection",
    year: "2026",
    venue: "Preprints.org",
    link: "https://doi.org/10.20944/preprints202610.1743.v1",
    authors: "M. Agholor et al.",
  },
  {
    type: "Conference Paper",
    title: "Decentralized Healthcare Crowdfunding: Leveraging Smart Contracts for Global Medical Research and Treatment",
    year: "2024",
    venue: "IEEE Conference Proceedings",
    link: "https://doi.org/10.1109/3ict64318.2024.10824646",
    description: "Peer-reviewed research examining blockchain technology and its real-world applications in healthcare.",
  },
];

const researchProfiles = [
  { label: "ORCID", href: "https://orcid.org/0009-0001-0046-9883", icon: Fingerprint },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=RcIQW00AAAAJ", icon: GraduationCap },
  { label: "SciProfiles", href: "https://sciprofiles.com/profile/miracleagholor", icon: FlaskConical },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/miracleagholor-tech", icon: Linkedin },
];

const articles = [
  {
    title: "Designing AI for People: Miracle Agholor on Responsibility and Innovation Across Continents",
    outlet: "BusinessDay",
    link: "https://businessday.ng/bd-weekender/article/designing-ai-for-people-miracle-agholor-on-responsibility-and-innovation-across-continents/",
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
                {book.cover ? (
                  <img
                    src={book.cover}
                    alt={`Cover of ${book.title} by Miracle Agholor`}
                    loading="lazy"
                    width={533}
                    height={800}
                    className="aspect-[2/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex aspect-[2/3] w-full flex-col justify-between bg-card p-5 text-card-foreground sm:p-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em]">Miracle Agholor</span>
                    <span className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{book.title}</span>
                    <span className="h-px w-12 bg-primary" />
                  </div>
                )}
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
          {publications.map((pub, index) => {
            const PublicationRow = pub.link ? motion.a : motion.div;
            return (
            <PublicationRow
              key={pub.title}
              href={pub.link}
              target={pub.link ? "_blank" : undefined}
              rel={pub.link ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.08 }}
              className="group grid sm:grid-cols-12 gap-2 sm:gap-6 py-7 border-b border-border px-2 sm:px-4 hover:bg-card transition-colors duration-300"
            >
              <span className="sm:col-span-2 text-sm text-muted-foreground pt-1">
                {pub.type}{pub.year && ` · ${pub.year}`}
              </span>
              <div className="sm:col-span-9">
                <h4 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors mb-2">
                  {pub.title}
                </h4>
                <p className="text-sm font-medium text-accent mb-2">{pub.venue}</p>
                {pub.authors && <p className="text-sm text-muted-foreground mb-2">{pub.authors}</p>}
                {pub.description && <p className="text-muted-foreground leading-relaxed">{pub.description}</p>}
                {pub.link && (
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                    View DOI <ArrowUpRight size={16} />
                  </span>
                )}
              </div>
              {pub.link && <ArrowUpRight size={20} aria-hidden="true" className="hidden sm:block sm:col-span-1 justify-self-end text-muted-foreground group-hover:text-accent transition-colors mt-1" />}
            </PublicationRow>
            );
          })}
        </div>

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

        <div className="mt-16 border-t border-border pt-8">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-5">
            Research Profiles
          </h3>
          <div className="flex flex-wrap gap-3">
            {researchProfiles.map((profile) => {
              const Icon = profile.icon;
              return (
                <Button key={profile.label} asChild variant="outline" size="icon" className="h-12 w-12 rounded-full">
                  <a href={profile.href} target="_blank" rel="noopener noreferrer" aria-label={profile.label} title={profile.label}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <span className="sr-only">{profile.label}</span>
                  </a>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
