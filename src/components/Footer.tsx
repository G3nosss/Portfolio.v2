"use client";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-10 px-6 md:px-16 bg-[#050508]">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-display font-black text-lg tracking-tight"
          style={{
            background: "linear-gradient(135deg, #fff 0%, #a5b4fc 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          AR<span style={{ WebkitTextFillColor: "#818cf8" }}>.</span>
        </p>
        <p className="text-xs text-white/25 tracking-widest">
          © 2026 AR3S. Built with Next.js &amp; Framer Motion.
        </p>
        <p className="text-xs text-white/20 font-mono">v1.0.0</p>
      </div>
    </footer>
  );
}
