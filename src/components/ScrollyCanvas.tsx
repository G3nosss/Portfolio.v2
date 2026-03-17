"use client";

import { useEffect, useRef, useCallback } from "react";
import { useScroll } from "framer-motion";

const TOTAL_FRAMES = 192;
const START_FRAME = 0;

// Frame filename pattern for sequence.v2: frame_000_delay-0.041s.webp
function getFrameUrl(index: number): string {
  const padded = String(index).padStart(3, "0");
  return `/sequence.v2/frame_${padded}_delay-0.041s.webp`;
}

// Linear interpolation for smooth tracking
function lerp(start: number, end: number, factor: number) {
  return start + (end - start) * factor;
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  // Keep track of exactly where we are, and where scroll wants us to be
  const currentFrameRef = useRef<number>(START_FRAME);
  const targetFrameRef = useRef<number>(START_FRAME);
  const rafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Draw the given image onto the canvas with "object-fit:cover" math
  const drawFrame = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // High quality rendering
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;

    if (!iw || !ih) return;

    // Math for object-fit: cover
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const ox = (cw - sw) / 2;
    const oy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, ox, oy, sw, sh);
  }, []);

  // Main render loop using requestAnimationFrame
  const renderLoop = useCallback(() => {
    // smoothly ease the current frame toward the target frame
    const current = currentFrameRef.current;
    const target = targetFrameRef.current;
    
    // Easing factor (lower = smoother/slower, higher = snappier)
    const eased = lerp(current, target, 0.08);
    currentFrameRef.current = eased;

    // We can only draw whole frames naturally, so we round the eased value
    const idx = Math.round(eased);
    const safeIdx = Math.max(0, Math.min(idx, TOTAL_FRAMES - 1));
    
    const img = imagesRef.current[safeIdx];
    if (img && img.complete) {
      drawFrame(img);
    }

    rafRef.current = requestAnimationFrame(renderLoop);
  }, [drawFrame]);

  // Handle Resize
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Draw immediately on resize so it doesn't blank out
    const safeIdx = Math.round(currentFrameRef.current);
    const img = imagesRef.current[safeIdx];
    if (img?.complete) drawFrame(img);
  }, [drawFrame]);

  // Preload memory reference for all frames up front
  useEffect(() => {
    imagesRef.current = [];
    
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new window.Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        // As soon as the very first sequence frame loads, draw it to establish first paint
        if (i === 0) {
          drawFrame(img);
        }
      };
      imagesRef.current[i] = img;
    }
  }, [drawFrame]);

  // Start render loop & handle resize
  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    rafRef.current = requestAnimationFrame(renderLoop);
    
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [resizeCanvas, renderLoop]);

  // Bind Target Frame to Scroll Progress
  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      targetFrameRef.current = latest * (TOTAL_FRAMES - 1);
    });
  }, [scrollYProgress]);

  return (
    <div ref={containerRef} className="relative" style={{ height: "500vh" }}>
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          style={{
            // Hardware acceleration & transform cues
            willChange: "transform",
            transform: "translateZ(0)"
          }}
        />
        {/* Vignette overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(5,5,8,0.55) 100%)",
          }}
        />
      </div>
    </div>
  );
}
