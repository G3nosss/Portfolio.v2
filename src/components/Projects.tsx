"use client";

import { motion, Variants } from "framer-motion";

interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  year: string;
  href: string;
  accent: string;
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
          <motion.a
            key={project.title}
            href={project.href}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={cardVariants}
            className="group relative glass glass-hover rounded-2xl p-7 flex flex-col gap-4 cursor-pointer overflow-hidden"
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
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] tracking-[0.35em] uppercase text-white/40 font-medium mb-1">
                  {project.category}
                </p>
                <h3 className="font-display text-xl font-bold text-white group-hover:text-white/90 transition-colors">
                  {project.title}
                </h3>
              </div>
              <span className="text-xs text-white/25 font-mono mt-1 shrink-0">
                {project.year}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-white/50 leading-relaxed flex-1">
              {project.description}
            </p>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-[10px] font-mono tracking-wide text-white/40 bg-white/5 border border-white/8 px-2.5 py-1 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Arrow */}
            <motion.div
              className="absolute bottom-6 right-6 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className="text-white/60"
              >
                <path
                  d="M1 11L11 1M11 1H3M11 1V9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
