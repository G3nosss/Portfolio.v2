"use client";

import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 60));
    return unsub;
  }, [scrollY]);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-16 py-5 flex items-center justify-between"
      style={{
        backgroundColor: scrolled ? "rgba(5,5,8,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
        transition: "background-color 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
      }}
    >
      {/* Logo */}
      <motion.a
        href="/"
        className="font-display font-black text-xl tracking-tight"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{
          background: "linear-gradient(135deg, #fff 0%, #a5b4fc 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        AR<span className="text-indigo-400">.</span>
      </motion.a>

      {/* Nav links */}
      <motion.nav
        className="hidden md:flex items-center gap-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm text-white/50 hover:text-white transition-colors duration-200 font-medium tracking-wide"
          >
            {link.label}
          </a>
        ))}
      </motion.nav>

      {/* CTA Button */}
      <motion.a
        href="mailto:aman@stemcorpdynamics.com?subject=Let's Talk — Portfolio Inquiry"
        id="nav-cta"
        className="relative group text-xs font-semibold tracking-[0.15em] uppercase px-5 py-2.5 rounded-full overflow-hidden"
        style={{
          border: "1px solid rgba(99,102,241,0.5)",
          color: "#a5b4fc",
        }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="relative z-10">Let&apos;s Talk</span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
        <span className="absolute inset-0 z-10 flex items-center justify-center text-xs font-semibold tracking-[0.15em] uppercase text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Let&apos;s Talk
        </span>
      </motion.a>
    </motion.header>
  );
}
