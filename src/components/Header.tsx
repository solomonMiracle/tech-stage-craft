import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#about", label: "About Miracle" },
  { href: "#journey", label: "My Story" },
  { href: "#company", label: "Our Team" },
  { href: "#expertise", label: "AI Expertise" },
  { href: "#consulting", label: "Consulting" },
  { href: "#speaking", label: "Speaking" },
  { href: "#moments", label: "Photo Gallery" },
  { href: "#publications", label: "Publications" },
  { href: "#contact", label: "Contact" },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 50);

      let current = "";
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background border-b border-border"
          : isMobileMenuOpen
            ? "bg-background"
             : "bg-background"
      }`}
    >
      <div className="section-container">
        {/* Top contact line, Dorsey-style. Collapses out of view once scrolled */}
        <div
          className={`hidden md:flex items-center justify-end gap-3 overflow-hidden text-[11px] font-medium tracking-[0.08em] text-muted-foreground transition-all duration-300 ${
            isScrolled ? "max-h-0 pt-0 opacity-0" : "max-h-10 pt-3 opacity-100"
          }`}
        >
          <a
            href="mailto:miracle.agholor@viziontechnology.com"
            className="hover:text-foreground transition-colors"
          >
            miracle.agholor@viziontechnology.com
          </a>
          <span aria-hidden="true">|</span>
          <a
            href="https://www.linkedin.com/in/miracleagholor-tech/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
        </div>

        <nav
          className={`flex items-center justify-between transition-all duration-300 ${
             isScrolled ? "h-20" : "h-20 md:h-24"
          }`}
        >
          <a href="#" className="flex min-w-0 flex-col gap-1 text-foreground" onClick={() => setIsMobileMenuOpen(false)}>
            <span className="text-base font-extrabold uppercase tracking-normal sm:text-2xl">
              Miracle Agholor
            </span>
            <span className="text-[10px] font-medium uppercase tracking-normal text-muted-foreground sm:text-xs">
              AI Engineer | Consultant | Speaker
            </span>
          </a>

          <Button
            variant="ghost"
            className="ml-3 h-11 shrink-0 gap-2 px-2 text-base font-semibold text-foreground hover:bg-secondary hover:text-foreground sm:px-4 [&_svg]:size-5"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="main-menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span>{isMobileMenuOpen ? "Close" : "Menu"}</span>
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="main-menu"
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              className="overflow-hidden bg-background"
            >
              <ul className="grid max-h-[calc(100dvh-140px)] grid-cols-1 overflow-y-auto pb-6 pt-2 md:grid-cols-3 md:gap-x-8">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-current={activeSection === link.href ? "location" : undefined}
                      className={`flex items-center justify-between py-3 text-base font-semibold tracking-normal transition-colors md:py-4 md:text-lg ${
                        activeSection === link.href
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={`h-[2px] w-5 rounded-full bg-accent transition-opacity ${
                          activeSection === link.href ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </a>
                  </li>
                ))}
                <li className="px-4 py-4">
                  <Button asChild className="rounded-full">
                  <a
                    href="#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Get in Touch
                  </a>
                  </Button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};
