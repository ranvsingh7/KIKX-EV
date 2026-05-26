"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";

const testimonials = [
  {
    name: "Aria K.",
    role: "Design Lead",
    quote: "The ride feels like gliding through the city. Silent, responsive, and stunning.",
  },
  {
    name: "Rahul M.",
    role: "Product Engineer",
    quote: "Smart features are intuitive and fast. The dashboard is a masterpiece.",
  },
  {
    name: "Lena P.",
    role: "Urban Explorer",
    quote: "Charging is lightning quick. KIKX EV is the future of city mobility.",
  },
  {
    name: "Theo J.",
    role: "Motion Designer",
    quote: "Every detail feels premium. The glow accents look unreal at night.",
  },
];

export default function TestimonialsSection() {
  const reduceMotion = useReducedMotion();
  const marquee = [...testimonials, ...testimonials];

  return (
    <section className="relative py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 md:px-10">
        <SectionHeading
          eyebrow="Testimonials"
          title="Rider Approved"
          description="Premium riders and creators share the future-forward energy of KIKX EV."
        />

        <div className="overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: reduceMotion ? 0 : 16,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {marquee.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className="glass min-w-[280px] max-w-[280px] rounded-3xl p-6"
              >
                <p className="text-sm leading-6 text-slate-200">{item.quote}</p>
                <div className="mt-6 text-xs uppercase tracking-[0.3em] text-slate-400">
                  {item.name} - {item.role}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
