  import { ArrowUp, Linkedin } from "lucide-react";
  import monogram from "@/assets/ma-monogram.png";
 
 export const Footer = () => {
   const scrollToTop = () => {
     window.scrollTo({ top: 0, behavior: "smooth" });
   };
 
   return (
    <footer className="bg-charcoal border-t border-border py-12">
       <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-foreground">
           <div>
             <a href="#" className="flex items-center gap-3 font-display text-2xl font-bold">
               <img src={monogram} alt="MA monogram" className="w-9 h-9 object-contain" loading="lazy" />
               Miracle<span className="text-accent">.</span>
             </a>
            <p className="text-sm text-muted-foreground mt-2">
               Founder & CEO, VizionMinds Technology Group | AI Engineering Consultant | Author | Speaker
             </p>
           </div>
           
            <div className="flex items-center gap-8">
              <nav className="hidden sm:flex items-center gap-6">
               <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
               <a href="#expertise" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Expertise</a>
                <a href="#consulting" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Consulting</a>
               <a href="#publications" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Publications</a>
               <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
               <a href="https://www.linkedin.com/in/miracleagholor-tech/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                 <Linkedin size={18} />
               </a>
              </nav>
             
             <button
               onClick={scrollToTop}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-border hover:border-accent hover:bg-accent text-muted-foreground hover:text-accent-foreground transition-all duration-300"
               aria-label="Back to top"
             >
               <ArrowUp size={18} />
             </button>
           </div>
         </div>
         
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
             © {new Date().getFullYear()} Miracle Agholor. All rights reserved.
           </p>
         </div>
       </div>
     </footer>
   );
 };