import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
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
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const destination = useRef<string>();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      let current = "";
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el && el.getBoundingClientRect().top <= 180) current = link.href;
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <motion.header
        initial={reduceMotion ? false : { y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}
        className="fixed inset-x-0 top-0 z-50 bg-background text-foreground"
      >
        <div className="section-container">
          <nav aria-label="Main navigation" className={`flex items-center justify-between gap-3 transition-[height] duration-300 ${isScrolled ? "h-20" : "h-20 md:h-24"}`}>
            <a href="#" aria-label="Miracle Agholor, home" className="group flex min-w-0 items-center gap-3 sm:gap-4">
              <span aria-hidden="true" className="brand-monogram text-secondary">MA<span className="text-accent">.</span></span>
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-sm font-semibold sm:text-xl">Miracle Agholor</span>
                <span className="text-[10px] text-muted-foreground sm:text-xs">AI Engineer · Consultant · Speaker</span>
              </span>
            </a>
            <div className="flex shrink-0 items-center gap-5">
              <Button asChild variant="signature" className="hidden md:inline-flex"><a href="#contact">Let’s talk <ArrowUpRight aria-hidden="true" /></a></Button>
              <Dialog.Trigger asChild>
                <Button ref={triggerRef} variant="ghost" aria-label="Open menu" className="h-11 gap-2 rounded-full px-3 text-base text-foreground hover:bg-secondary hover:text-secondary-foreground sm:px-4">
                  <Menu aria-hidden="true" /><span>Menu</span>
                </Button>
              </Dialog.Trigger>
            </div>
          </nav>
        </div>
        <motion.div aria-hidden="true" className="h-0.5 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
      </motion.header>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-background/80 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            const target = destination.current;
            destination.current = undefined;
            if (!target) return;
            event.preventDefault();
            requestAnimationFrame(() => {
              const element = document.querySelector<HTMLElement>(target);
              if (!element) return;
              element.tabIndex = -1;
              element.focus({ preventScroll: true });
              element.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
            });
          }}
          className="navigation-panel fixed inset-0 z-[70] overflow-y-auto bg-secondary text-secondary-foreground focus:outline-none"
        >
          <div className="section-container flex min-h-full flex-col">
            <div className="flex h-20 shrink-0 items-center justify-between md:h-24">
              <Dialog.Title className="text-lg font-semibold">Miracle Agholor</Dialog.Title>
              <Dialog.Close asChild><Button variant="ghost" aria-label="Close menu" className="h-11 gap-2 rounded-full text-secondary-foreground hover:bg-card-foreground/10 hover:text-secondary-foreground"><X aria-hidden="true" /> Close</Button></Dialog.Close>
            </div>
            <nav aria-label="Explore website" className="flex flex-1 flex-col justify-center py-4 md:py-12">
              <ul className="grid gap-x-20 md:grid-cols-2 lg:grid-cols-3">
                {navLinks.map((link, index) => (
                  <li key={link.href}>
                    <a href={link.href} aria-current={activeSection === link.href ? "location" : undefined}
                      onClick={(event) => { event.preventDefault(); destination.current = link.href; history.replaceState(null, "", link.href); setOpen(false); }}
                      className="group flex min-h-14 items-center gap-4 py-3 text-xl font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:min-h-28 md:text-3xl">
                      <span aria-hidden="true" className="w-5 shrink-0 text-xs tabular-nums text-card-foreground/50">{String(index + 1).padStart(2, "0")}</span>
                      <span className="flex-1">{link.label}</span>
                      <ArrowUpRight aria-hidden="true" className={`h-5 w-5 transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1 ${activeSection === link.href ? "text-primary" : "text-card-foreground/40"}`} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 pt-6">
              <a className="break-all text-base transition-colors hover:text-primary" href="mailto:miracle.agholor@viziontechnology.com">miracle.agholor@viziontechnology.com</a>
              <a href="https://www.linkedin.com/in/miracleagholor-tech/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary">LinkedIn <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
