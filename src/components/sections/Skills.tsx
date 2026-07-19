"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const skills = [
  { name: "MERN Stack", orbit: 1, delay: 0 },
  { name: "Android Studio", orbit: 1, delay: 2 },
  { name: "iOS App Dev", orbit: 1, delay: 4 },
  { name: "PostgreSQL", orbit: 2, delay: 1 },
  { name: "MongoDB", orbit: 2, delay: 3 },
  { name: "Firebase", orbit: 2, delay: 5 },
  { name: "Python", orbit: 3, delay: 0 },
  { name: "Java", orbit: 3, delay: 1.5 },
  { name: "C++", orbit: 3, delay: 3 },
  { name: "Git/GitHub", orbit: 3, delay: 4.5 },
];

export default function Skills() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section id="skills" ref={containerRef} className="py-24 md:py-32 relative overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent z-0" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter mb-4">
            Technical <span className="text-gradient-accent">Arsenal</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A carefully curated stack of modern technologies for building premium digital experiences.
          </p>
        </motion.div>

        <motion.div 
          className="relative w-full max-w-3xl aspect-square flex items-center justify-center"
          style={{ scale, opacity }}
        >
          {/* Core Center */}
          <div className="w-24 h-24 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center z-20 shadow-[0_0_50px_rgba(59,130,246,0.3)]">
            <span className="font-display font-bold text-accent">DEV</span>
          </div>

          {/* Orbits */}
          {[1, 2, 3].map((orbitIndex) => (
            <div 
              key={`orbit-${orbitIndex}`}
              className="absolute rounded-full border border-white/5"
              style={{
                width: `${orbitIndex * 33}%`,
                height: `${orbitIndex * 33}%`,
                zIndex: 10 - orbitIndex
              }}
            />
          ))}

          {/* Skill Nodes */}
          {skills.map((skill, index) => {
            return (
              <motion.div
                key={skill.name}
                className="absolute inset-0 pointer-events-none"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20 + skill.orbit * 10,
                  repeat: Infinity,
                  ease: "linear",
                  delay: -skill.delay, // start at different positions
                }}
              >
                <motion.div
                  className="absolute flex items-center justify-center pointer-events-auto"
                  style={{ 
                    left: "50%",
                    top: `${50 - skill.orbit * 16.5}%`
                  }}
                  initial={{ rotate: 0, x: "-50%", y: "-50%" }}
                  animate={{ rotate: -360, x: "-50%", y: "-50%" }} // counter-rotate to keep text upright
                  transition={{
                    duration: 20 + skill.orbit * 10,
                    repeat: Infinity,
                    ease: "linear",
                    delay: -skill.delay,
                  }}
                >
                  <div className="glass px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium hover:border-accent/50 transition-colors cursor-default">
                    {skill.name}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
