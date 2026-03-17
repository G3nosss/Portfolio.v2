"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface OverlaySection {
  progress: [number, number]; // scroll range when visible
  text: string[];
  sub?: string;
  align: "center" | "left" | "right";
  xOffset: string; // tailwind class or style
}

const sections: OverlaySection[] = [
  {
    progress: [0, 0.18],
    text: ["AR3S.", "Hardware Engineer &", "Creative Developer."],
    sub: "BUILDING AT THE INTERSECTION OF EMBEDDED SYSTEMS AND SOFTWARE.",
    align: "center",
    xOffset: "0%",
  },
  {
    progress: [0.28, 0.48],
    text: ["From microcontrollers to cloud", "— I ship real things."],
    sub: "",
    align: "left",
    xOffset: "0%",
  },
  {
    progress: [0.57, 0.78],
    text: ["Bridging hardware", "and software."],
    sub: "— Where low-level code meets high-level design.",
    align: "right",
    xOffset: "0%",
  },
];

function Section({
  s,
  scrollYProgress,
}: {
  s: OverlaySection;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const [inStart, inEnd] = s.progress;
  // Fade in / out window
  const fadeIn = [inStart, inStart + 0.06];
  const fadeOut = [inEnd - 0.06, inEnd];

  const rawOpacity = useTransform(
    scrollYProgress,
    [fadeIn[0], fadeIn[1], fadeOut[0], fadeOut[1]],
    [0, 1, 1, 0]
  );
  const opacity = useSpring(rawOpacity, { stiffness: 80, damping: 25 });

  const rawY = useTransform(
    scrollYProgress,
    [fadeIn[0], fadeIn[1], fadeOut[0], fadeOut[1]],
    [40, 0, 0, -30]
  );
  const y = useSpring(rawY, { stiffness: 80, damping: 25 });

  const rawX = useTransform(
    scrollYProgress,
    [inStart, inEnd],
    s.align === "left" ? [-30, 0] : s.align === "right" ? [30, 0] : [0, 0]
  );
  const x = useSpring(rawX, { stiffness: 60, damping: 20 });

  const alignClass =
    s.align === "center"
      ? "items-center text-center justify-end pb-32" // Panel 1: Center bottom
      : s.align === "left"
      ? "items-start text-left pl-8 md:pl-20 lg:pl-32 justify-end pb-24" // Panel 2: Bottom left
      : "items-end text-right pr-8 md:pr-20 lg:pr-32 justify-end pb-32"; // Panel 3: Bottom right

  return (
    <motion.div
      style={{ opacity, y, x }}
      className={`absolute inset-0 flex flex-col pointer-events-none ${alignClass}`}
    >
      <div className="space-y-4">
        {s.text.map((line, i) => (
          <motion.h1
            key={i}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-[-0.02em]"
            style={{
              fontFamily: "'Clash Display', sans-serif",
              background:
                "linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.85) 50%, #a5b4fc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {line}
          </motion.h1>
        ))}
        {s.sub && (
          <motion.p
            className="uppercase tracking-[0.15em] font-medium opacity-60 max-w-md"
            style={{ 
              fontFamily: "'Satoshi', sans-serif",
              fontSize: "11px",
            }}
          >
            {s.sub}
          </motion.p>
        )}
      </div>

      {/* Decorative line */}
      <motion.div
        className="mt-8 h-px w-16 bg-gradient-to-r from-indigo-400 to-purple-400"
        style={{ opacity }}
      />
    </motion.div>
  );
}

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={containerRef}
      className="absolute top-0 left-0 w-full pointer-events-none"
      style={{ height: "500vh", zIndex: 10 }}
    >
      <div className="sticky top-0 h-screen w-full">
        {sections.map((s, i) => (
          <Section key={i} s={s} scrollYProgress={scrollYProgress} />
        ))}

        {/* Scroll hint — fades out early */}
        <ScrollHint scrollYProgress={scrollYProgress} />
      </div>
    </div>
  );
}

function ScrollHint({
  scrollYProgress,
}: {
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const opacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  return (
    <motion.div
      style={{ opacity }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
    >
      <span className="text-white/30 text-xs tracking-[0.3em] uppercase font-light">
        Scroll
      </span>
      <motion.div
        className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent"
        animate={{ scaleY: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
