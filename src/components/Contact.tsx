 import { motion } from "framer-motion";
 import { useInView } from "framer-motion";
 import { useRef, useState } from "react";
 import { Mail, MapPin, Send, Linkedin, Twitter } from "lucide-react";
 
 export const Contact = () => {
   const ref = useRef(null);
   const isInView = useInView(ref, { once: true, margin: "-100px" });
   const [formData, setFormData] = useState({
     name: "",
     email: "",
     subject: "",
     message: "",
   });
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     // Handle form submission
     console.log("Form submitted:", formData);
     alert("Thank you for your message! I'll get back to you soon.");
     setFormData({ name: "", email: "", subject: "", message: "" });
   };
 
   return (
    <section id="contact" className="py-24 lg:py-32 bg-background" ref={ref}>
       <div className="section-container">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={isInView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
         >
           <span className="text-sm font-medium text-accent uppercase tracking-widest">Contact</span>
           <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
             Let's Connect
           </h2>
          <div className="divider-red mx-auto mb-6" />
           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
             Interested in speaking engagements, research collaborations, or consulting? 
             I'd love to hear from you.
           </p>
         </motion.div>
 
         <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
           {/* Contact Info */}
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={isInView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="lg:col-span-2 space-y-8"
           >
             <div>
               <h3 className="font-display text-2xl font-semibold text-foreground mb-6">
                 Get in Touch
               </h3>
               <div className="space-y-6">
                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-accent/10 text-accent flex-shrink-0">
                     <Mail size={20} />
                   </div>
                   <div>
                     <p className="font-medium text-foreground">Email</p>
                     <a href="mailto:hello@miracleagholor.com" className="text-muted-foreground hover:text-accent transition-colors">
                       hello@miracleagholor.com
                     </a>
                   </div>
                 </div>
                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-accent/10 text-accent flex-shrink-0">
                     <MapPin size={20} />
                   </div>
                   <div>
                     <p className="font-medium text-foreground">Location</p>
                     <p className="text-muted-foreground">United Kingdom</p>
                   </div>
                 </div>
               </div>
             </div>
 
             <div>
               <h4 className="font-medium text-foreground mb-4">Follow Me</h4>
               <div className="flex gap-3">
                 <a
                   href="#"
                   className="w-12 h-12 flex items-center justify-center rounded-lg bg-muted hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                   aria-label="LinkedIn"
                 >
                   <Linkedin size={20} />
                 </a>
                 <a
                   href="#"
                   className="w-12 h-12 flex items-center justify-center rounded-lg bg-muted hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                   aria-label="Twitter"
                 >
                   <Twitter size={20} />
                 </a>
               </div>
             </div>
           </motion.div>
 
           {/* Contact Form */}
           <motion.div
             initial={{ opacity: 0, x: 30 }}
             animate={isInView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.6, delay: 0.3 }}
             className="lg:col-span-3"
           >
             <form onSubmit={handleSubmit} className="card-elevated p-8">
               <div className="grid sm:grid-cols-2 gap-6 mb-6">
                 <div>
                   <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                     Name
                   </label>
                   <input
                     type="text"
                     id="name"
                     required
                     value={formData.name}
                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                     className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                     placeholder="Your name"
                   />
                 </div>
                 <div>
                   <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                     Email
                   </label>
                   <input
                     type="email"
                     id="email"
                     required
                     value={formData.email}
                     onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                     className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                     placeholder="your@email.com"
                   />
                 </div>
               </div>
               <div className="mb-6">
                 <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                   Subject
                 </label>
                 <input
                   type="text"
                   id="subject"
                   required
                   value={formData.subject}
                   onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                   className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                   placeholder="Speaking Engagement / Consulting / Other"
                 />
               </div>
               <div className="mb-6">
                 <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                   Message
                 </label>
                 <textarea
                   id="message"
                   required
                   rows={5}
                   value={formData.message}
                   onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                   className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none"
                   placeholder="Tell me about your project or inquiry..."
                 />
               </div>
               <button type="submit" className="btn-primary w-full sm:w-auto gap-2">
                 <Send size={18} />
                 Send Message
               </button>
             </form>
           </motion.div>
         </div>
       </div>
     </section>
   );
 };