 import { ArrowUp } from "lucide-react";
 
 export const Footer = () => {
   const scrollToTop = () => {
     window.scrollTo({ top: 0, behavior: "smooth" });
   };
 
   return (
     <footer className="bg-primary text-primary-foreground py-12">
       <div className="section-container">
         <div className="flex flex-col md:flex-row items-center justify-between gap-6">
           <div>
             <a href="#" className="font-display text-2xl font-bold">
               Miracle<span className="text-accent">.</span>
             </a>
             <p className="text-sm opacity-60 mt-2">
               Technology Professional | AI Researcher | Entrepreneur
             </p>
           </div>
           
           <div className="flex items-center gap-8">
             <nav className="hidden sm:flex items-center gap-6">
               <a href="#about" className="text-sm opacity-60 hover:opacity-100 transition-opacity">About</a>
               <a href="#expertise" className="text-sm opacity-60 hover:opacity-100 transition-opacity">Expertise</a>
               <a href="#publications" className="text-sm opacity-60 hover:opacity-100 transition-opacity">Publications</a>
               <a href="#contact" className="text-sm opacity-60 hover:opacity-100 transition-opacity">Contact</a>
             </nav>
             
             <button
               onClick={scrollToTop}
               className="w-10 h-10 flex items-center justify-center rounded-full bg-accent/20 hover:bg-accent text-accent hover:text-accent-foreground transition-all duration-300"
               aria-label="Back to top"
             >
               <ArrowUp size={18} />
             </button>
           </div>
         </div>
         
         <div className="border-t border-primary-foreground/10 mt-8 pt-8 text-center">
           <p className="text-sm opacity-60">
             © {new Date().getFullYear()} Miracle Agholor. All rights reserved.
           </p>
         </div>
       </div>
     </footer>
   );
 };