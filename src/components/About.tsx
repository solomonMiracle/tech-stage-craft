 import { motion } from "framer-motion";
 import { useInView } from "framer-motion";
 import { useRef } from "react";
 import { Award, Globe, Lightbulb, Users } from "lucide-react";
 
 const highlights = [
   {
     icon: Lightbulb,
     title: "AI & Innovation",
     description: "Researching autonomous systems and human-AI collaboration",
   },
   {
     icon: Globe,
     title: "Global Perspective",
     description: "Focus on technology adoption in emerging markets",
   },
    {
      icon: Users,
      title: "Founder & CEO",
      description: "VizionMinds Technology Group — Deep Tech",
    },
   {
     icon: Award,
     title: "Recognition",
     description: "Africa Under 40 CEOs Award 2025",
   },
 ];
 
 export const About = () => {
   const ref = useRef(null);
   const isInView = useInView(ref, { once: true, margin: "-100px" });
 
   return (
    <section id="about" className="py-24 lg:py-32 bg-secondary" ref={ref}>
       <div className="section-container">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={isInView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
         >
           <span className="text-sm font-medium text-accent uppercase tracking-widest">About Me</span>
           <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            The Vision Behind the Voice
           </h2>
          <div className="divider-red mx-auto" />
         </motion.div>
 
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
           {/* Content */}
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={isInView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.6, delay: 0.2 }}
           >
             <p className="text-lg text-muted-foreground leading-relaxed mb-6">
               I'm a UK-based technology professional, researcher, and thought leader working at the 
               intersection of <span className="text-foreground font-medium">artificial intelligence</span>,{" "}
               <span className="text-foreground font-medium">agentic systems</span>, and{" "}
               <span className="text-foreground font-medium">data sovereignty</span>.
             </p>
             <p className="text-lg text-muted-foreground leading-relaxed mb-6">
               My work examines how intelligent systems are reshaping institutions, healthcare delivery, 
               governance structures, and economic power across both developed and emerging markets. 
               Through my companies and research, I focus on building practical, scalable solutions 
               aligned with long-term economic and social value.
             </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                As <span className="text-foreground font-medium">Founder & CEO of VizionMinds Technology Group</span>, 
                I lead a deep technology company building autonomous intelligence for resilient sensing 
                and connectivity — with engineering teams in the UK and Nigeria.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I hold a <span className="text-foreground font-medium">First Class Honours</span> in 
                Applied Computing from the University of East London, am a proud member of the 
                British Computer Society (BCS), and collaborate with universities across the{" "}
                <span className="text-foreground font-medium">UK, USA, and internationally</span>.
              </p>
           </motion.div>
 
           {/* Highlights Grid */}
           <motion.div
             initial={{ opacity: 0, x: 30 }}
             animate={isInView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.6, delay: 0.4 }}
             className="grid sm:grid-cols-2 gap-6"
           >
             {highlights.map((item, index) => (
               <motion.div
                 key={item.title}
                 initial={{ opacity: 0, y: 20 }}
                 animate={isInView ? { opacity: 1, y: 0 } : {}}
                 transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="p-6 bg-secondary/50 border border-border rounded-lg group hover:border-accent/50 transition-all duration-300"
               >
                 <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-accent/10 text-accent mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                   <item.icon size={24} />
                 </div>
                 <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                   {item.title}
                 </h3>
                 <p className="text-sm text-muted-foreground">{item.description}</p>
               </motion.div>
             ))}
           </motion.div>
         </div>
       </div>
     </section>
   );
 };