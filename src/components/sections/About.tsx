"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter mb-4">
            Background & <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            I'm currently building a production mobile application deployed to the Google Play Store, collaborating with cross-functional teams to ship features on a regular release cycle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bento Box 1: Experience */}
          <motion.div 
            className="md:col-span-2 glass-card rounded-3xl p-8 relative overflow-hidden group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h3 className="text-2xl font-display font-semibold mb-6">Experience</h3>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
              {[
                { role: "Software Developer", company: "TechAxis Global LLC (Remote)", year: "2026 - Present" },
                { role: "CS Undergraduate", company: "Vishwa Vishwani Institute", year: "2023 - 2027" },
              ].map((item, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-accent bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 z-10" />
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-2rem)] ml-8 md:ml-0 p-4 rounded-2xl glass transition-all hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-white">{item.role}</h4>
                      <span className="text-xs text-accent font-medium">{item.year}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bento Box 2: Education & Interests */}
          <motion.div 
            className="glass-card rounded-3xl p-8 flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div>
              <h3 className="text-2xl font-display font-semibold mb-4">Focus Areas</h3>
              <p className="text-muted-foreground mb-6">
                Specializing in Agentic AI Systems, Full-Stack Web Development, and cross-platform native iOS & Android Application Development.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {["Agentic AI", "Native Mobile", "Full-Stack", "C++ & Generative AI"].map((tag, i) => (
                <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-white/80">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Bento Box 3: Location */}
          <motion.div 
            className="glass-card rounded-3xl p-8 flex items-center justify-center relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            {/* Minimal Globe / Location visualization could go here. For now, a stylish text layout */}
            <div className="z-20 text-center">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mx-auto mb-4 relative">
                <div className="absolute inset-0 rounded-full border border-accent/50 animate-ping opacity-20" />
                <div className="w-2 h-2 rounded-full bg-accent" />
              </div>
              <p className="font-mono text-sm text-muted-foreground">Based in</p>
              <h3 className="text-2xl font-display font-bold text-white mt-4">Hyderabad</h3>
              <p className="text-xs text-accent mt-2">India</p>
            </div>
          </motion.div>
          
          {/* Bento Box 4: Stat */}
          <motion.div 
            className="md:col-span-2 glass-card rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="mb-6 md:mb-0">
              <h3 className="text-4xl font-display font-bold text-white mb-2">90+</h3>
              <p className="text-muted-foreground">Lighthouse Performance Score</p>
            </div>
            <div className="w-full md:w-1/2 bg-white/5 h-2 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-accent to-purple-500"
                initial={{ width: 0 }}
                whileInView={{ width: "95%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
