"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";

const features = [
  "120km Range",
  "Smart Dashboard",
  "Regenerative Braking",
  "AI Ride Analytics",
];

export default function PerformanceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="performance" className="relative py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center md:px-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="flex flex-col gap-8"
        >
          <SectionHeading
            eyebrow="Performance"
            title="Precision Torque"
            description="Instant response, silent acceleration, and intelligent balance tuned for urban dominance."
          />
          <div className="grid gap-4">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <span className="h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_10px_rgba(132,204,22,0.7)]" />
                <span className="text-sm uppercase tracking-[0.2em] text-slate-200">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="glass relative rounded-3xl p-8"
        >
          <div className="absolute -top-8 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-sky-400/30 blur-[50px]" />
          <div className="flex flex-col gap-6">
            <div className="text-xs uppercase tracking-[0.4em] text-slate-300">
              Speed Meter
            </div>
            <div className="relative flex items-center justify-center">
              <div className="h-48 w-48 rounded-full border border-white/10" />
              <motion.div
                className="absolute h-40 w-40 rounded-full border border-sky-400/40"
                animate={{ rotate: 360 }}
                transition={{ duration: reduceMotion ? 0 : 12, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute text-4xl font-semibold text-white">90</div>
              <div className="absolute top-[62%] text-xs uppercase tracking-[0.4em] text-slate-400">
                km/h
              </div>
            </div>
            <div className="grid gap-3">
              <div className="text-xs uppercase tracking-[0.4em] text-slate-300">
                Battery Flow
              </div>
              <div className="h-2 w-full rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-lime-300"
                  animate={{ width: ["20%", "100%", "30%"] }}
                  transition={{ duration: reduceMotion ? 0 : 6, repeat: Infinity }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
