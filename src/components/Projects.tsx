"use client";

import { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";

interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  year: string;
  href: string;
  accent: string;
  liveUrl?: string;
  hasCertificate?: boolean;
}

const projects: Project[] = [
  {
    title: "AM32 ESC",
    category: "EMBEDDED / FIRMWARE",
    description:
      "Custom ESC built on STM32F051K6T6 with FD6288Q MOSFETs, AM32 firmware, SWD flashing via Blue Pill ST-Link.",
    tech: ["STM32", "AM32", "KiCad", "C"],
    year: "2024",
    href: "#",
    accent: "from-indigo-500 to-violet-600",
  },
  {
    title: "AR3S IDE",
    category: "CLOUD IDE / TOOLING",
    description:
      "Browser-based IDE for embedded systems. Code ESP8266/STM32 from any device.",
    tech: ["AWS EC2", "React", "Nginx", "Node.js"],
    year: "2024",
    href: "#",
    accent: "from-cyan-400 to-blue-600",
    liveUrl: "https://www.ar3s.me",
  },
  {
    title: "Ru — Sovereign AI",
    category: "AI / PERSONAL OS",
    description:
      "Local personal AI OS on Android (Termux) with voice, WhatsApp control, and persistent memory.",
    tech: ["Python", "Node.js", "Groq", "Edge-TTS"],
    year: "2024",
    href: "#",
    accent: "from-rose-500 to-pink-600",
  },
  {
    title: "NCVT Pen",
    category: "HARDWARE / IOT",
    description:
      "Capacitive voltage tester pen that writes, detects live current, and doubles as a power bank. Won ₹10K DST India Scholarship.",
    tech: ["Hardware", "PCB Design"],
    year: "2023",
    href: "#",
    accent: "from-emerald-400 to-teal-600",
    hasCertificate: true,
  },
  {
    title: "Cognitive Active Sonar",
    category: "RESEARCH / AI",
    description:
      "Converts sonar waves to images with AI-based acoustic anti-spoofing and frequency-shifting defense.",
    tech: ["Python", "AI/ML", "Signal Processing"],
    year: "2023",
    href: "#",
    accent: "from-amber-400 to-orange-500",
  },
  {
    title: "Robot Head α2.0.33",
    category: "ROBOTICS / ANIMATRONICS",
    description:
      "Will Cogley-style animatronic endoskeleton head — 3D printed on Bambu Lab A1, servo-driven.",
    tech: ["CAD", "3D Print", "Servo Control"],
    year: "2022",
    href: "#",
    accent: "from-purple-500 to-fuchsia-600",
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: [0.215, 0.61, 0.355, 1.0],
    },
  }),
};

export default function Projects() {
  const [showCert, setShowCert] = useState(false);

  return (
    <section id="projects" className="relative py-32 px-6 md:px-16 lg:px-24 bg-[#050508]">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1.0] }}
        className="mb-20"
      >
        <p className="text-xs tracking-[0.4em] uppercase text-indigo-400 font-medium mb-4">
          Selected Work
        </p>
        <h2 className="font-display text-5xl md:text-7xl font-black tracking-tight text-white">
          Projects
          <span className="text-gradient">.</span>
        </h2>
        <div className="mt-6 h-px w-24 bg-gradient-to-r from-indigo-500 to-purple-500" />
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={cardVariants}
            onClick={() => {
              if (project.liveUrl) {
                window.open(project.liveUrl, "_blank");
              } else if (project.href !== "#") {
                window.location.hash = project.href;
              }
            }}
            className="group relative glass glass-hover rounded-2xl p-7 flex flex-col gap-4 overflow-hidden cursor-pointer"
          >
            {/* Subtle top gradient accent */}
            <div
              className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${project.accent} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
            />

            {/* Glow on hover */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 pointer-events-none rounded-2xl`}
            />

            {/* Header row */}
            <div className="flex items-start justify-between gap-3 relative z-10">
              <div>
                <p className="text-[10px] tracking-[0.35em] uppercase text-white/40 font-medium mb-1">
                  {project.category}
                </p>
                <h3 className="font-display text-xl font-bold text-white group-hover:text-white/90 transition-colors">
                  {project.title}
                </h3>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-xs text-white/25 font-mono shrink-0">
                  {project.year}
                </span>
                {project.liveUrl && project.title !== "AR3S IDE" && (
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white transition-colors"
                    whileHover={{ scale: 1.2, x: 2, y: -2 }}
                    title="Live Link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </motion.a>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-white/50 leading-relaxed flex-1 relative z-10">
              {project.description}
            </p>

            {/* Actions / Tech tags */}
            <div className="flex flex-col gap-4 mt-auto relative z-10">
              {project.hasCertificate && (
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowCert(true);
                  }}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Certificate
                </motion.button>
              )}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono tracking-wide text-white/40 bg-white/5 border border-white/8 px-2.5 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Main Link Arrow */}
            {project.title !== "AR3S IDE" && (
              <motion.a
                href={project.href}
                className="absolute bottom-6 right-6 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                onClick={(e) => e.stopPropagation()}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-white/60">
                  <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.a>
            )}
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {showCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCert(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 md:p-10 cursor-zoom-out sm:overflow-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-[90vw] max-h-[85vh] cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowCert(false)}
                className="absolute -top-12 right-0 md:-right-12 md:top-0 w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
              <img
                src="/images/ncvt-certificate.jpg"
                alt="NCVT Certificate"
                className="w-full h-full object-contain rounded-lg shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
