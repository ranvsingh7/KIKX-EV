"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "../ui/SectionHeading";

export default function ExperienceSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -120]);

  return (
    <section ref={ref} className="relative py-24">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <motion.div
          style={{ y }}
          className="relative overflow-hidden rounded-[48px] border border-white/10 bg-gradient-to-br from-[#0b111f] via-[#0c1426] to-[#0a0f1a] p-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_60%)]" />
          <div className="absolute inset-0 opacity-30 noise-layer" />
          <div className="relative z-10 flex flex-col gap-10">
            <SectionHeading
              eyebrow="Experience"
              title="Cinematic City Flow"
              description="A premium ride experience that adapts to your surroundings with intuitive feedback, ambient lighting, and silent power."
            />
            <div className="grid gap-6 md:grid-cols-3">
              {[
                "Ambient LED Aura",
                "Silent Drive Mode",
                "Adaptive Suspension",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 text-xs uppercase tracking-[0.3em] text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
