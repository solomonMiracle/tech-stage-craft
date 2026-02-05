 import { motion } from "framer-motion";
 import { ArrowDown, Linkedin, Twitter, BookOpen } from "lucide-react";
 import portraitImage from "@/assets/portrait.jpg";
 
 export const Hero = () => {
   return (
     <section className="relative min-h-screen flex items-center bg-hero-pattern overflow-hidden">
       {/* Background decorative elements */}
       <div className="absolute inset-0 overflow-hidden">
         <div className="absolute top-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
         <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
       </div>
 
       <div className="section-container relative z-10 pt-32 pb-20">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
           {/* Content */}
           <motion.div
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="order-2 lg:order-1"
           >
             <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.4 }}
               className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-6"
             >
               <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
               <span className="text-sm font-medium text-accent-foreground">
                 Technology Professional & Thought Leader
               </span>
             </motion.div>
 
             <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-6">
               Miracle{" "}
               <span className="text-gradient-gold">Agholor</span>
             </h1>
 
             <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
               AI Researcher, Author, and Entrepreneur working at the intersection of 
               <span className="text-foreground font-medium"> artificial intelligence</span>,{" "}
               <span className="text-foreground font-medium">agentic systems</span>, and{" "}
               <span className="text-foreground font-medium">applied innovation</span>.
             </p>
 
             <div className="flex flex-wrap gap-4 mb-10">
               <a href="#contact" className="btn-primary">
                 Book Speaking Engagement
               </a>
               <a href="#publications" className="btn-outline-gold">
                 View Publications
               </a>
             </div>
 
             {/* Social Links */}
             <div className="flex items-center gap-4">
               <span className="text-sm text-muted-foreground">Connect:</span>
               <div className="flex gap-3">
                 <a
                   href="#"
                   className="w-10 h-10 flex items-center justify-center rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                   aria-label="LinkedIn"
                 >
                   <Linkedin size={18} />
                 </a>
                 <a
                   href="#"
                   className="w-10 h-10 flex items-center justify-center rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                   aria-label="Twitter"
                 >
                   <Twitter size={18} />
                 </a>
                 <a
                   href="#"
                   className="w-10 h-10 flex items-center justify-center rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                   aria-label="Publications"
                 >
                   <BookOpen size={18} />
                 </a>
               </div>
             </div>
           </motion.div>
 
           {/* Image */}
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8, delay: 0.4 }}
             className="order-1 lg:order-2 relative"
           >
             <div className="relative">
               {/* Decorative frame */}
               <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl blur-sm" />
               <div className="absolute top-4 left-4 right-4 bottom-4 border-2 border-accent/30 rounded-xl" />
               
               <img
                 src={portraitImage}
                 alt="Miracle Agholor - Technology Professional"
                 className="relative w-full max-w-md mx-auto lg:max-w-none aspect-[3/4] object-cover object-top rounded-xl shadow-2xl"
               />
               
               {/* Floating badge */}
               <motion.div
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: 1 }}
                 className="absolute -right-4 sm:right-4 bottom-8 bg-card p-4 rounded-lg shadow-xl border border-border"
               >
                 <p className="text-sm font-medium text-foreground">BCS Member</p>
                 <p className="text-xs text-muted-foreground">British Computer Society</p>
               </motion.div>
             </div>
           </motion.div>
         </div>
 
         {/* Scroll indicator */}
         <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.2 }}
           className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
         >
           <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
           <motion.div
             animate={{ y: [0, 8, 0] }}
             transition={{ duration: 1.5, repeat: Infinity }}
           >
             <ArrowDown size={20} className="text-accent" />
           </motion.div>
         </motion.div>
       </div>
     </section>
   );
 };