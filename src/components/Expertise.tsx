 import { motion } from "framer-motion";
 import { useInView } from "framer-motion";
 import { useRef } from "react";
 import { Brain, Database, Shield, Cpu, TrendingUp, Network, Satellite, Zap, HeartPulse, Landmark, Wheat } from "lucide-react";
 
 const expertiseAreas = [
   {
     icon: Brain,
     title: "Artificial Intelligence",
     description: "Research and application of AI systems, including autonomous decision-making architectures and human-AI collaboration frameworks.",
   },
   {
     icon: Cpu,
     title: "Agentic Systems",
     description: "Designing intelligent agents that can reason, plan, and act autonomously while maintaining human oversight and control.",
   },
   {
     icon: Database,
     title: "Blockchain Technology",
     description: "Developing decentralized solutions including smart contracts for healthcare crowdfunding and institutional applications.",
   },
   {
     icon: Shield,
     title: "Data Sovereignty",
     description: "Advocating for technological sovereignty and responsible data governance, particularly for underrepresented regions.",
   },
   {
     icon: TrendingUp,
     title: "Digital Transformation",
     description: "Guiding organizations through technology adoption strategies that drive economic development and institutional efficiency.",
   },
    {
      icon: Network,
      title: "Applied Innovation",
      description: "Building practical, scalable technology solutions across sectors including agriculture, healthcare, and finance.",
    },
    {
      icon: Satellite,
      title: "Communications & Space Systems",
      description: "Space system engineering, satellite-derived analytics, and resilient next-generation network architectures.",
    },
    {
      icon: Zap,
      title: "Energy Sector",
      description: "Intelligent sensing and autonomous systems for energy infrastructure resilience and monitoring.",
    },
    {
      icon: HeartPulse,
      title: "Health Sector",
      description: "AI-driven healthcare delivery, decentralized medical research funding, and health data systems.",
    },
    {
      icon: Landmark,
      title: "Defense Sector",
      description: "Secure autonomous systems, radar imaging, and sensing technologies for defense applications.",
    },
    {
      icon: Wheat,
      title: "Agriculture Sector",
      description: "AI-enhanced agricultural food production and digital twin models for crops and farming operations.",
    },
  ];
 
 export const Expertise = () => {
   const ref = useRef(null);
   const isInView = useInView(ref, { once: true, margin: "-100px" });
 
   return (
     <section id="expertise" className="py-24 lg:py-32" ref={ref}>
       <div className="section-container">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={isInView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
         >
           <span className="text-sm font-medium text-accent uppercase tracking-widest">Expertise</span>
           <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
             Areas of Focus
           </h2>
          <div className="divider-red mx-auto mb-6" />
           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
             Combining technical depth with strategic vision to address complex challenges 
             at the intersection of technology, governance, and society.
           </p>
         </motion.div>
 
         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
           {expertiseAreas.map((area, index) => (
             <motion.div
               key={area.title}
               initial={{ opacity: 0, y: 30 }}
               animate={isInView ? { opacity: 1, y: 0 } : {}}
               transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
               className="group relative"
             >
               <div className="card-elevated p-8 h-full relative overflow-hidden">
                 {/* Hover gradient effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/10 group-hover:to-accent/5 transition-all duration-500" />
                 
                 <div className="relative z-10">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/30 mb-6 group-hover:bg-accent group-hover:text-accent-foreground group-hover:scale-110 transition-all duration-300">
                     <area.icon size={28} />
                   </div>
                   <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                     {area.title}
                   </h3>
                   <p className="text-muted-foreground leading-relaxed">
                     {area.description}
                   </p>
                 </div>
               </div>
             </motion.div>
           ))}
         </div>
       </div>
     </section>
   );
 };