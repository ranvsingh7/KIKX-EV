"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { MouseEvent } from "react";
import { useState } from "react";
import StatCounter from "../ui/StatCounter";
import SectionHeading from "../ui/SectionHeading";

const cards = [
  { title: "Top Speed", value: 90, suffix: " km/h", label: "Velocity" },
  { title: "Battery Range", value: 120, suffix: " km", label: "Range" },
  { title: "Fast Charging", value: 80, suffix: "%", label: "In 35 min" },
  { title: "Smart Sync", value: 5, suffix: "G", label: "Connectivity" },
];

function TiltCard({ title, value, suffix, label }: (typeof cards)[number]) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / 12;
    const y = -(event.clientY - rect.top - rect.height / 2) / 12;
    setTilt({ x, y });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition"
      style={{ transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-sky-400/10 via-transparent to-lime-400/10 opacity-0 transition group-hover:opacity-100" />
      <div className="relative z-10 flex flex-col gap-6">
        <div className="text-xs uppercase tracking-[0.4em] text-slate-400">
          {title}
        </div>
        <StatCounter value={value} suffix={suffix} label={label} />
      </div>
    </div>
  );
}

export default function ScooterShowcaseSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="showcase" className="relative py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 md:px-10">
        <SectionHeading
          eyebrow="Showcase"
          title="Sculpted For Speed"
          description="KIKX EV blends aerodynamics with elevated intelligence. Every curve is engineered for momentum, balance, and silent power."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {cards.map((card) => (
            <TiltCard key={card.title} {...card} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
