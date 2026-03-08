 import { motion } from "framer-motion";
 import { useInView } from "framer-motion";
 import { useRef } from "react";
import { Mic, Users, Calendar, ArrowRight, Play, Tv } from "lucide-react";
import speakingImage from "@/assets/speaking.png";
import conferenceImage from "@/assets/conference.jpg";

const speakingTopics = [
  "The Future of Agentic Intelligence",
  "AI Governance & Ethical System Design",
  "Technological Sovereignty for Emerging Markets",
  "Blockchain Applications in Healthcare",
  "AI-Enhanced Agricultural Food Production",
  "Digital Transformation Strategies",
  "Human-AI Collaboration Frameworks",
];

const mediaAppearances = [
  {
    outlet: "Channels TV",
    topic: "AI & Data-Driven Innovation",
    link: "https://www.linkedin.com/posts/miracleagholor-tech_artificial-intelligence-and-the-future-of-activity-7425837007861485568-RCbn?utm_source=share&utm_medium=member_desktop&rcm=ACoAACR7SEIBCSybBNh_k4aCmAJYjBVxVfGJXkw",
  },
  {
    outlet: "Channels TV",
    topic: "How AI Could Enhance Agricultural Food Production",
    link: "#",
  },
];
 
 export const Speaking = () => {
   const ref = useRef(null);
   const isInView = useInView(ref, { once: true, margin: "-100px" });
 
   return (
    <section id="speaking" className="py-24 lg:py-32 bg-charcoal" ref={ref}>
       <div className="section-container">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
           {/* Content */}
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={isInView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.6 }}
           >
             <span className="text-sm font-medium text-accent uppercase tracking-widest">Speaking</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
               Sharing Insights on Technology & Innovation
             </h2>
             <div className="w-16 h-1 rounded-full bg-accent mb-8" />
             
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
               I engage with conferences, academic forums, and media discussions, providing analysis on 
               artificial intelligence, applied innovation, and the societal implications of emerging 
               technologies—with particular focus on Africa and underrepresented regions.
             </p>
 
            <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
               <Mic size={20} className="text-accent" />
               Speaking Topics
             </h3>
             <ul className="grid sm:grid-cols-2 gap-3 mb-8">
               {speakingTopics.map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-sm text-muted-foreground">
                   <ArrowRight size={16} className="text-accent mt-0.5 flex-shrink-0" />
                   {topic}
                 </li>
               ))}
             </ul>
 
             <div className="flex flex-wrap gap-6 mb-8">
               <div className="flex items-center gap-3">
                 <div className="w-12 h-12 flex items-center justify-center rounded-full bg-accent/20">
                   <Users size={20} className="text-accent" />
                 </div>
                 <div>
                  <p className="text-2xl font-bold text-foreground">100+</p>
                  <p className="text-sm text-muted-foreground">Audience Members</p>
                 </div>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-12 h-12 flex items-center justify-center rounded-full bg-accent/20">
                   <Calendar size={20} className="text-accent" />
                 </div>
                 <div>
                  <p className="text-2xl font-bold text-foreground">Available</p>
                  <p className="text-sm text-muted-foreground">For Bookings</p>
                 </div>
               </div>
             </div>
 
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Tv size={20} className="text-accent" />
                Media Appearances
              </h3>
              <div className="space-y-3 mb-8">
                {mediaAppearances.map((appearance) => (
                  <a
                    key={appearance.topic}
                    href={appearance.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card/50 hover:border-accent/50 transition-colors group"
                  >
                    <Play size={16} className="text-accent flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">{appearance.topic}</p>
                      <p className="text-xs text-muted-foreground">{appearance.outlet}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="btn-primary">
                  Book for Speaking
                </a>
              </div>
           </motion.div>
 
           {/* Images */}
           <motion.div
             initial={{ opacity: 0, x: 30 }}
             animate={isInView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="relative"
           >
             <div className="grid gap-4">
              <div className="relative rounded-xl overflow-hidden shadow-2xl border border-border">
                 <img
                   src={speakingImage}
                   alt="Miracle Agholor speaking at a conference"
                   className="w-full aspect-video object-cover"
                 />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
               </div>
              <div className="relative rounded-xl overflow-hidden shadow-xl border border-border">
                 <img
                   src={conferenceImage}
                   alt="Miracle Agholor at a tech conference"
                   className="w-full aspect-video object-cover"
                 />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
               </div>
             </div>
           </motion.div>
         </div>
       </div>
     </section>
   );
 };