import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const exploreLinks = [
  { href: "#about", label: "About Miracle" },
  { href: "#journey", label: "My Story" },
  { href: "#company", label: "Our Team" },
  { href: "#moments", label: "Photo Gallery" },
];

const workLinks = [
  { href: "#consulting", label: "AI Consulting" },
  { href: "#speaking", label: "Speaking & Media" },
  { href: "#publications", label: "Books & Research" },
  { href: "#expertise", label: "Areas of Focus" },
];

export const Footer = () => (
  <footer id="contact" className="bg-secondary text-card-foreground scroll-mt-24 py-16 sm:py-20 lg:pt-24 lg:pb-10">
    <div className="section-container">
      <div className="grid gap-y-12 gap-x-10 lg:grid-cols-2 lg:gap-x-20">
        <div className="min-w-0">
          <p className="text-sm font-medium text-primary mb-5">Consulting · Speaking · Collaboration</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-normal mb-6">Start a conversation.</h2>
          <a
            href="mailto:miracle.agholor@viziontechnology.com"
            className="group inline-flex max-w-full items-start gap-3 text-lg sm:text-2xl font-medium hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="min-w-0 break-words">miracle.agholor@<wbr />viziontechnology.com</span>
            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
          </a>
          <p className="mt-7 text-card-foreground/70 leading-relaxed">Founder &amp; CEO, VizionMinds Technology Group<br />AI Engineering Consultant · Author · Speaker</p>
          <p className="mt-4 text-sm text-card-foreground/70">United Kingdom</p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <nav aria-label="Footer explore">
            <h3 className="text-sm font-semibold text-card-foreground/70 mb-5">Explore</h3>
            <ul className="space-y-4">
              {exploreLinks.map((link) => (
                <li key={link.href}><a href={link.href} className="text-base hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{link.label}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer professional work">
            <h3 className="text-sm font-semibold text-card-foreground/70 mb-5">Professional Work</h3>
            <ul className="space-y-4">
              {workLinks.map((link) => (
                <li key={link.href}><a href={link.href} className="text-base hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{link.label}</a></li>
              ))}
              <li>
                <a href="https://www.linkedin.com/in/miracleagholor-tech/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-base hover:text-primary transition-colors">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
              </li>
              <li>
                <a href="https://orcid.org/0009-0001-0046-9883" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-base hover:text-primary transition-colors">ORCID <ArrowUpRight size={15} aria-hidden="true" /></a>
              </li>
              <li>
                <a href="https://scholar.google.com/citations?user=RcIQW00AAAAJ" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-base hover:text-primary transition-colors">Google Scholar <ArrowUpRight size={15} aria-hidden="true" /></a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="mt-16 lg:mt-24 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <a href="#" className="text-xl sm:text-2xl font-bold hover:text-primary transition-colors">Miracle Agholor</a>
          <p className="mt-3 text-xs sm:text-sm text-card-foreground/70 leading-relaxed">© {new Date().getFullYear()} Miracle Agholor. All rights reserved.</p>
        </div>
        <Button
          variant="ghost"
          className="self-start sm:self-auto text-card-foreground/70 hover:bg-card-foreground/10 hover:text-card-foreground gap-3"
          onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
        >
          Back to top <ArrowUp aria-hidden="true" />
        </Button>
      </div>
    </div>
  </footer>
);