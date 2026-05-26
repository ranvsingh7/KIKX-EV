"use client";

import { motion, useReducedMotion } from "framer-motion";
import MagneticButton from "../ui/MagneticButton";

export default function BookingSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="book" className="relative py-24">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="relative overflow-hidden rounded-[48px] border border-white/10 bg-gradient-to-r from-sky-500/20 via-cyan-500/10 to-lime-400/20 p-12"
        >
          <div className="absolute inset-0 animate-shimmer bg-[length:200%_200%] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase tracking-[0.4em] text-slate-200">
                Booking
              </span>
              <h3 className="text-3xl font-semibold uppercase tracking-[0.08em] text-white md:text-4xl">
                The Future Starts Now
              </h3>
              <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.3em] text-slate-200">
                <span>Dealership</span>
                <span>Pan-India</span>
                <a href="tel:+919910596636" className="transition hover:text-white">
                  +91 99105 96636
                </a>
                <a href="tel:+917011264900" className="transition hover:text-white">
                  +91 70112 64900
                </a>
                <a
                  href="mailto:kikxele@gmail.com"
                  className="transition hover:text-white"
                >
                  kikxele@gmail.com
                </a>
              </div>
            </div>
            <MagneticButton label="Reserve KIKX EV" href="#" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
