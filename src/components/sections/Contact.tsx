"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Terminal } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [easterEggActive, setEasterEggActive] = useState(false);
  
  const formRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(formRef, { once: true, margin: "-100px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormState({ name: "", email: "", message: "" });
      alert("Message sent successfully!");
    }, 1500);
  };

  const handleEasterEgg = () => {
    setEasterEggActive(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row gap-16">
        
        {/* Contact Info */}
        <motion.div 
          className="w-full md:w-1/2 flex flex-col justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div 
            className="inline-block cursor-pointer mb-6" 
            onDoubleClick={handleEasterEgg}
            title="Double click for a surprise"
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">
              Let's build <br/>
              <span className="text-gradient">something</span> <br/>
              <span className="text-accent">extraordinary.</span>
            </h2>
          </div>
          
          <p className="text-muted-foreground text-lg mb-10 max-w-md">
            Whether you have a vision for a new product, or just want to chat about the future of the web, I'd love to hear from you.
          </p>

          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">Email</p>
              <a href="mailto:sakethrapaka8@gmail.com" className="hover-target text-xl font-medium text-white hover:text-accent transition-colors block mb-1">
                sakethrapaka8@gmail.com
              </a>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">Phone</p>
              <a href="tel:+918919675702" className="hover-target text-xl font-medium text-white hover:text-accent transition-colors block mb-1">
                +91 8919675702
              </a>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">Location</p>
              <p className="text-xl font-medium text-white">
                Hyderabad, India
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          ref={formRef}
          className="w-full md:w-1/2"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {easterEggActive ? (
            <div className="glass-card rounded-3xl p-8 h-full min-h-[500px] flex flex-col">
              <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
                <Terminal className="text-accent" size={20} />
                <span className="font-mono text-sm text-white/70">saketh@portfolio:~/recruiter-mode</span>
                <button 
                  onClick={() => setEasterEggActive(false)}
                  className="ml-auto text-xs text-muted-foreground hover:text-white"
                >
                  [Exit]
                </button>
              </div>
              <div className="font-mono text-sm text-green-400 flex-1 space-y-4">
                <p>{">"} initializing recruiter module...</p>
                <p className="text-white/70">{">"} loading skill_matrix.json [██████████] 100%</p>
                <p>{">"} WARNING: High levels of frontend mastery detected.</p>
                <p>{">"} Recommend immediate contact to secure talent.</p>
                <div className="mt-8 border border-green-400/30 p-4 rounded bg-green-400/5">
                  <p className="text-white mb-2">QUICK STATS:</p>
                  <ul className="text-white/70 space-y-1 ml-4 list-disc">
                    <li>Years of Experience: 5+</li>
                    <li>Core: React, Next.js, TS</li>
                    <li>Specialty: Animation, WebGL</li>
                    <li>Availability: Open to offers</li>
                  </ul>
                </div>
                <p className="animate-pulse mt-4">_</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-[50px] pointer-events-none" />
              
              <div className="relative z-10 space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-white/70 ml-1">Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div className="relative z-10 space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-white/70 ml-1">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="relative z-10 space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-white/70 ml-1">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="hover-target relative z-10 w-full bg-white text-black font-medium rounded-xl px-4 py-4 flex items-center justify-center gap-2 overflow-hidden group"
              >
                <span className="relative z-10">
                  {isSubmitting ? "Sending..." : "Send Message"}
                </span>
                {!isSubmitting && (
                  <Send size={18} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                )}
                <div className="absolute inset-0 bg-accent translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
