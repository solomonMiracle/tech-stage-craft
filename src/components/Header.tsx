import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import monogram from "@/assets/ma-monogram-ink.png";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#company", label: "VizionMinds" },
  { href: "#expertise", label: "Expertise" },
  { href: "#consulting", label: "Consulting" },
  { href: "#speaking", label: "Speaking" },
  { href: "#moments", label: "Moments" },
  { href: "#publications", label: "Publications" },
  { href: "#contact", label: "Contact" },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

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
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background border-b border-border shadow-[0_10px_30px_-24px_hsl(var(--foreground)/0.25)]"
          : isMobileMenuOpen
            ? "bg-background"
            : "bg-gradient-to-l from-background via-background/85 to-transparent"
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
            isScrolled ? "h-14" : "h-16 md:h-20"
          }`}
        >
          <a href="#" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
            <img
              src={monogram}
              alt="MA monogram"
              className="w-10 h-10 object-contain"
              width={40}
              height={40}
              loading="lazy"
            />
            <span className="whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.22em] text-foreground">
              Miracle Agholor
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-5 xl:gap-6 whitespace-nowrap">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`group relative inline-block text-[11px] font-bold uppercase tracking-[0.1em] transition-colors duration-300 ${
                    activeSection === link.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-accent transition-all duration-300 ${
                      activeSection === link.href ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden md:inline-flex btn-primary !px-6 !py-2.5 !text-[12px] !tracking-[0.1em] whitespace-nowrap"
          >
            Get in Touch
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground p-2"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden bg-background border-t border-border"
            >
              <ul className="py-2">
                {navLinks.map((link) => (
                  <li key={link.href} className="border-b border-border/60 last:border-b-0">
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-4 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors ${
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
                  <a
                    href="#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="btn-primary w-full text-center"
                  >
                    Get in Touch
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};
