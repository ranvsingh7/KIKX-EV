"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";

const features = [
  { title: "GPS Tracking", icon: "M12 2 L20 10 L12 18 L4 10 Z" },
  { title: "Mobile App Integration", icon: "M7 3 H17 V21 H7 Z" },
  { title: "Anti Theft Lock", icon: "M7 11 V7 A5 5 0 0 1 17 7 V11" },
  { title: "Voice Control", icon: "M12 4 V14" },
  { title: "Navigation Assist", icon: "M12 2 L19 19 L12 15 L5 19 Z" },
  { title: "Ride Analytics", icon: "M5 16 L10 11 L14 15 L19 9" },
];

export default function SmartFeaturesSection() {
  const reduceMotion = useReducedMotion();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  return (
    <section id="smart" className="relative py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 md:px-10">
        <SectionHeading
          eyebrow="Smart Features"
          title="Intelligent By Design"
          description="Every ride is monitored, optimized, and protected by a smart ecosystem that stays connected to you."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          onMouseMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            setMouse({ x: event.clientX - rect.left, y: event.clientY - rect.top });
          }}
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100"
                style={{
                  background: `radial-gradient(280px circle at ${mouse.x}px ${mouse.y}px, rgba(56,189,248,0.25), transparent 65%)`,
                }}
              />
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-400/40 bg-sky-400/10">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="#7dd3fc"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={feature.icon} />
                  </svg>
                </div>
                <div className="text-sm uppercase tracking-[0.3em] text-white">
                  {feature.title}
                </div>
                <p className="text-sm leading-6 text-slate-300">
                  Seamless control and real-time intelligence built for futuristic city flow.
                </p>
              </div>
              <div className="absolute inset-0 rounded-3xl border border-transparent transition group-hover:border-sky-400/30" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
