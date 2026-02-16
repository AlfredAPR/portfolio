"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Overlay de ruido SVG (feTurbulence) para textura premium */
function NoiseOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 opacity-[0.05]"
      aria-hidden
    >
      <svg className="h-full w-full">
        <filter id="noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}

/** Cursor circular con spring y mix-blend-mode: difference */
function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const cursorSize = 24; // w-6 h-6
  const x = useMotionValue(-cursorSize);
  const y = useMotionValue(-cursorSize);
  const springConfig = { damping: 25, stiffness: 400 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX - cursorSize / 2);
      y.set(e.clientY - cursorSize / 2);
      if (!isVisible) setIsVisible(true);
    };
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    document.body.addEventListener("mouseenter", handleMouseEnter);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [x, y, isVisible]);

  // No mostrar cursor personalizado en dispositivos táctiles
  useEffect(() => {
    const hasTouch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;
    if (hasTouch) setIsVisible(false);
  }, []);

  // Ocultar cursor nativo cuando el custom cursor está activo
  useEffect(() => {
    if (isVisible) {
      document.body.classList.add("custom-cursor-active");
    } else {
      document.body.classList.remove("custom-cursor-active");
    }
    return () => document.body.classList.remove("custom-cursor-active");
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-50 h-6 w-6 rounded-full border border-white bg-white mix-blend-difference"
      style={{
        x: xSpring,
        y: ySpring,
      }}
      aria-hidden
    />
  );
}

export default function PremiumEffects({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <NoiseOverlay />
      <CustomCursor />
    </>
  );
}
