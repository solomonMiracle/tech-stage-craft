 import { motion } from "framer-motion";
import { ArrowDown, Linkedin, Twitter, BookOpen, Award, Mic } from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.png";
 
 export const Hero = () => {
   return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Dramatic gradient background */}
       <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-charcoal" />
        {/* Subtle red accent glow */}
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[100px]" />
       </div>
 
      <div className="section-container relative z-10 pt-24 lg:pt-32 pb-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[calc(100vh-8rem)]">
           {/* Content */}
           <motion.div
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-1 lg:col-span-6 xl:col-span-5"
           >
            {/* Credential badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 border border-accent/30 rounded-full"
              >
                <Award size={14} className="text-accent" />
                <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  Africa Under 40 CEOs
                </span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-muted/50 border border-border rounded-full"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  BCS Member
                </span>
              </motion.div>
            </div>
 
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground leading-[0.95] mb-6 tracking-tight">
              Miracle
              <br />
              <span className="text-gradient-red">Agholor</span>
             </h1>
 
            {/* Tagline with vertical bar accent */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-1 h-16 bg-gradient-to-b from-accent to-accent/30 rounded-full" />
              <div>
                <p className="text-lg sm:text-xl text-foreground font-light tracking-wide">
                  AI Researcher
                </p>
                <p className="text-lg sm:text-xl text-foreground font-light tracking-wide">
                  Author & Entrepreneur
                </p>
                <p className="text-lg sm:text-xl text-foreground font-light tracking-wide">
                  Thought Leader
                </p>
              </div>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-10 max-w-lg">
              Pioneering the future of <span className="text-foreground">artificial intelligence</span> and{" "}
              <span className="text-foreground">agentic systems</span>. Building technologies that 
              reshape institutions and empower emerging markets.
             </p>
 
            <div className="flex flex-wrap gap-4 mb-12">
               <a href="#contact" className="btn-primary">
                <Mic size={18} className="mr-2" />
                Book for Speaking
               </a>
              <a href="#publications" className="btn-outline-light">
                Explore Work
               </a>
             </div>
 
             {/* Social Links */}
            <div className="flex items-center gap-5">
              <span className="text-xs text-muted-foreground uppercase tracking-widest">Follow</span>
              <div className="w-8 h-px bg-border" />
               <div className="flex gap-3">
                 <a
                   href="#"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-border hover:border-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                   aria-label="LinkedIn"
                 >
                  <Linkedin size={18} strokeWidth={1.5} />
                 </a>
                 <a
                   href="#"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-border hover:border-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                   aria-label="Twitter"
                 >
                  <Twitter size={18} strokeWidth={1.5} />
                 </a>
                 <a
                   href="#"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-border hover:border-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                   aria-label="Publications"
                 >
                  <BookOpen size={18} strokeWidth={1.5} />
                 </a>
               </div>
             </div>
           </motion.div>
 
          {/* Hero Portrait - Large & Dramatic */}
           <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="order-1 lg:order-2 lg:col-span-6 xl:col-span-7 relative"
           >
            <div className="relative flex justify-center lg:justify-end">
              {/* Dramatic lighting effect behind portrait */}
              <div className="absolute inset-0 flex items-center justify-center lg:justify-end">
                <div className="w-[300px] sm:w-[400px] lg:w-[500px] xl:w-[550px] h-[400px] sm:h-[500px] lg:h-[600px] xl:h-[700px] bg-gradient-to-t from-accent/20 via-accent/5 to-transparent rounded-full blur-3xl" />
              </div>
               
              {/* Portrait container */}
              <div className="relative">
                {/* Red accent line */}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "60%" }}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="absolute -left-4 lg:-left-8 top-1/4 w-1 bg-gradient-to-b from-accent via-accent to-transparent rounded-full"
                />
                
                <img
                  src={heroPortrait}
                  alt="Miracle Agholor - Technology Professional & Public Figure"
                  className="relative w-[280px] sm:w-[350px] lg:w-[420px] xl:w-[480px] h-auto object-cover object-top"
                  style={{
                    maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
                  }}
                />
                
                {/* Floating stats badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="absolute -left-4 sm:left-0 lg:-left-12 bottom-1/4 bg-card/90 backdrop-blur-sm p-4 rounded-lg border border-border shadow-2xl"
                >
                  <p className="text-3xl font-bold text-accent">2026</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Book Release</p>
                </motion.div>
                
                {/* Author badge */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4 }}
                  className="absolute right-0 sm:-right-4 lg:-right-8 top-1/3 bg-accent text-accent-foreground px-4 py-2 rounded-lg shadow-2xl"
                >
                  <p className="text-xs font-bold uppercase tracking-wider">Published Author</p>
                </motion.div>
              </div>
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
          <span className="text-[10px] text-muted-foreground uppercase tracking-[0.25em]">Discover</span>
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