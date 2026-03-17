"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 md:px-16 lg:px-24 bg-[#050508]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1.0] }}
          className="space-y-6"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-indigo-400 font-medium">
            About
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white leading-tight">
            Hardware &
            <br />
            <span className="text-gradient">Software.</span>
          </h2>
          <p className="text-white/50 leading-relaxed text-base">
            I&apos;m an 18-year-old embedded systems engineer and developer based in Assam, India. I build everything from custom ESCs and IoT systems to cloud-native IDEs and AI assistants — hardware and software, end to end.
          </p>
          <p className="text-white/40 leading-relaxed text-sm">
            Currently interning at Stemcorp Dynamics Pvt. Ltd. in robotics, self-funding my studies while working on research in cognitive sonar systems and applying to the Thiel Fellowship.
          </p>

          <motion.a
            href="#contact"
            className="inline-flex items-center gap-3 text-sm font-semibold text-indigo-400 hover:text-white transition-colors duration-200 group"
            whileHover={{ x: 4 }}
          >
            Start a project together
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1.0], delay: 0.1 }}
          className="flex flex-col justify-center h-full"
        >
          <div className="grid grid-cols-2 gap-8 md:gap-12">
            {[
              { num: "3+", label: "Years building" },
              { num: "10+", label: "Projects shipped" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-5xl font-black text-white">{stat.num}</p>
                <p className="text-sm text-white/40 mt-2 tracking-wide uppercase font-medium">{stat.label}</p>
              </div>
            ))}
            <div className="col-span-2 pt-8 border-t border-white/8">
                <p className="font-display text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500">₹10K</p>
                <p className="text-sm text-white/40 mt-2 tracking-wide uppercase font-medium">DST India Scholarship</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
