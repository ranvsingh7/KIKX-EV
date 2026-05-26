"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 120, damping: 20 });
  const ringY = useSpring(y, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX - 6);
      y.set(event.clientY - 6);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <motion.div className="cursor-ring absolute" style={{ x: ringX, y: ringY }} />
      <motion.div className="cursor-dot absolute" style={{ x, y }} />
    </div>
  );
}
