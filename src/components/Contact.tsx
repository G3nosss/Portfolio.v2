"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-40 px-6 md:px-16 lg:px-24 bg-[#050508] overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-[80px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1.0] }}
        className="relative z-10 max-w-3xl mx-auto text-center space-y-8"
      >
        <p className="text-xs tracking-[0.4em] uppercase text-indigo-400 font-medium">
          Get in Touch
        </p>
        <h2 className="font-display text-5xl md:text-7xl font-black text-white leading-tight">
          Let&apos;s build
          <br />
          <span className="text-gradient">something real.</span>
        </h2>
        <p className="text-white/45 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Open to internships, freelance hardware/software projects, and research collabs.
        </p>

        {/* Reach me at block */}
        <div id="contact-info" className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-2xl mx-auto">
          {[
            { 
              title: "💼 Work / Internship", 
              email: "aman@stemcorpdynamics.com",
              href: "mailto:aman@stemcorpdynamics.com"
            },
            { 
              title: "🎓 Academic / Research", 
              email: "aman@pragjyotishcollege.ac.in",
              href: "mailto:aman@pragjyotishcollege.ac.in"
            }
          ].map((card, i) => (
            <motion.a
              key={i}
              href={card.href}
              className="glass p-6 rounded-2xl text-left hover:border-indigo-500/50 transition-all duration-300 group"
              whileHover={{ y: -5 }}
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-2">{card.title}</h3>
              <p className="text-sm font-medium text-white group-hover:text-indigo-400 transition-colors">{card.email}</p>
            </motion.a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="pt-8">
          <motion.a
            href="#contact-info"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-semibold text-sm tracking-wide relative group overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative z-10 text-white flex items-center gap-2">
              Contact <span>→</span>
            </span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4 pt-12 flex-wrap">
          {[
            { label: "GitHub", href: "https://github.com/G3nosss" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/aman-sarma-806293378" },
            { label: "Instagram", href: "https://www.instagram.com/who.ar3s" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-white/40 glass border-white/5 px-5 py-2 rounded-full hover:text-white hover:border-indigo-500/30 transition-all duration-200 tracking-wide"
            >
              {s.label}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
