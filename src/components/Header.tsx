 import { useState, useEffect } from "react";
 import { motion } from "framer-motion";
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
 
   useEffect(() => {
     const handleScroll = () => {
       setIsScrolled(window.scrollY > 50);
     };
     window.addEventListener("scroll", handleScroll);
     return () => window.removeEventListener("scroll", handleScroll);
   }, []);
 
   return (
     <motion.header
       initial={{ y: -100 }}
       animate={{ y: 0 }}
       transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
           ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-gradient-to-l from-background via-background/85 to-transparent"
        }`}
     >
       <div className="section-container">
         {/* Top contact line, Dorsey-style */}
         <div className="hidden md:flex items-center justify-end gap-2 pt-3 text-xs text-muted-foreground">
           <a href="mailto:miracle.agholor@viziontechnology.com" className="hover:text-foreground transition-colors">
             miracle.agholor@viziontechnology.com
           </a>
           <span>|</span>
           <a
             href="https://www.linkedin.com/in/miracleagholor-tech/"
             target="_blank"
             rel="noopener noreferrer"
             className="hover:text-foreground transition-colors"
           >
             LinkedIn
           </a>
         </div>
         <nav className="flex items-center justify-between h-16">
           <a href="#" className="flex items-center gap-3">
             <img src={monogram} alt="MA monogram" className="w-10 h-10 object-contain" width={40} height={40} loading="lazy" />
             <span className="text-sm font-light uppercase tracking-[0.35em] text-foreground">
               Miracle Agholor
             </span>
           </a>
 
           {/* Desktop Navigation */}
           <ul className="hidden md:flex items-center gap-5 xl:gap-6 whitespace-nowrap">
             {navLinks.map((link) => (
               <li key={link.href}>
                 <a
                   href={link.href}
                   className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
                 >
                   {link.label}
                 </a>
               </li>
             ))}
           </ul>
 
           <a href="#contact" className="hidden md:inline-flex btn-primary">
             Get in Touch
           </a>
 
           {/* Mobile Menu Button */}
           <button
             className="md:hidden text-foreground p-2"
             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
           >
             {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
           </button>
         </nav>
 
         {/* Mobile Navigation */}
         {isMobileMenuOpen && (
           <motion.div
             initial={{ opacity: 0, height: 0 }}
             animate={{ opacity: 1, height: "auto" }}
             exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-border"
           >
             <ul className="py-4 space-y-2">
               {navLinks.map((link) => (
                 <li key={link.href}>
                   <a
                     href={link.href}
                     onClick={() => setIsMobileMenuOpen(false)}
                     className="block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                   >
                     {link.label}
                   </a>
                 </li>
               ))}
               <li className="px-4 pt-2">
                 <a href="#contact" className="btn-primary w-full text-center">
                   Get in Touch
                 </a>
               </li>
             </ul>
           </motion.div>
         )}
       </div>
     </motion.header>
   );
 };