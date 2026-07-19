"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import Image from "next/image";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const projects = [
  {
    id: 1,
    title: "Remindo",
    category: "Full-Stack & Mobile App",
    description: "A comprehensive task management application available on Web, iOS, and Android, featuring task creation, deadline tracking, and automated reminders.",
    longDescription: "Remindo is a versatile task management system built across multiple platforms (Web, iOS, Android). It features robust backend architecture powered by PostgreSQL and the MERN stack. I delivered this project independently as a sole developer, owning the system end-to-end from database schema to the UI on all platforms.",
    image: "/remindo-logo.jpg",
    tags: ["MERN Stack", "React Native", "iOS", "Android", "PostgreSQL"],
    live: "https://example.com",
    github: "https://github.com/sakethrapaka8",
    year: "2023"
  }
];

function TiltCard({ project, onClick }: { project: any, onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative h-[400px] w-full rounded-3xl cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div 
        className="absolute inset-0 rounded-3xl overflow-hidden glass-card"
        style={{ transform: "translateZ(30px)" }}
      >
        <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-black/20 transition-colors duration-500" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
          <p className="text-accent text-sm font-medium mb-2" style={{ transform: "translateZ(50px)" }}>
            {project.category}
          </p>
          <h3 className="text-3xl font-display font-bold text-white mb-4" style={{ transform: "translateZ(60px)" }}>
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-2" style={{ transform: "translateZ(40px)" }}>
            {project.tags?.slice(0, 3).map((t: string) => (
              <span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 backdrop-blur-md border border-white/20 text-white">
                {t}
              </span>
            ))}
            {project.tags && project.tags.length > 3 && (
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 backdrop-blur-md border border-white/20 text-white">
                +{project.tags.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  // Lock body scroll when modal is open
  if (typeof window !== "undefined") {
    document.body.style.overflow = selectedProject ? "hidden" : "auto";
  }

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter mb-4">
            Selected <span className="text-gradient">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A showcase of digital products engineered with precision and designed for impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: "1000px" }}>
          {projects.map((project) => (
            <TiltCard 
              key={project.id} 
              project={project} 
              onClick={() => setSelectedProject(project)} 
            />
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div 
              className="absolute inset-0 bg-background/80 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            />
            
            {/* Modal Content */}
            <motion.div 
              className="relative w-full max-w-5xl bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <button 
                className="absolute top-6 right-6 z-50 p-2 glass rounded-full hover:bg-white/20 transition-colors"
                onClick={() => setSelectedProject(null)}
              >
                <X size={24} />
              </button>

              <div className="w-full md:w-1/2 h-[300px] md:h-auto relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col overflow-y-auto">
                <span className="text-accent font-medium mb-2">{selectedProject.category}</span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                  {selectedProject.title}
                </h2>
                
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {selectedProject.longDescription || selectedProject.description}
                </p>
                
                <div className="mb-8">
                  <h4 className="text-sm uppercase tracking-wider text-white/50 font-semibold mb-4">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags?.map((t: string) => (
                      <span key={t} className="px-3 py-1.5 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-white/80">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="mt-auto pt-8 flex gap-4">
                  <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="flex-1 hover-target flex items-center justify-center gap-2 px-6 py-4 bg-white text-black rounded-full font-medium transition-transform hover:scale-105">
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="flex-1 hover-target flex items-center justify-center gap-2 px-6 py-4 glass rounded-full font-medium hover:bg-white/10 transition-colors">
                    <GithubIcon />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
