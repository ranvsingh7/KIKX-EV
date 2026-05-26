"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { MouseEvent } from "react";
import { useRef } from "react";

type MagneticButtonProps = {
  label: string;
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
};

export default function MagneticButton({
  label,
  href,
  variant = "primary",
  className = "",
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 14 });
  const springY = useSpring(y, { stiffness: 120, damping: 14 });

  const baseClasses =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition";
  const variants = {
    primary:
      "bg-gradient-to-r from-sky-400 via-cyan-300 to-lime-300 text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.35)]",
    ghost:
      "border border-white/20 bg-white/5 text-white hover:border-white/40",
  };

  const handleMove = (event: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;
    x.set(offsetX * 0.25);
    y.set(offsetY * 0.25);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref as never}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      <span className="relative z-10">{label}</span>
      <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 transition hover:opacity-100" />
    </Component>
  );
}
