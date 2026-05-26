"use client";

import { motion, useReducedMotion } from "framer-motion";
import MagneticButton from "../ui/MagneticButton";

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen overflow-hidden pt-28">
      <div className="absolute inset-0 hero-grid opacity-30" />
      <div className="absolute inset-0">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-sky-500/20 blur-[140px]" />
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-lime-400/20 blur-[120px]" />
        <div className="absolute bottom-10 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-500/10 blur-[160px]" />
        <div className="absolute left-24 top-40 h-20 w-[2px] animate-float bg-gradient-to-b from-sky-400/0 via-sky-400/60 to-sky-400/0" />
        <div className="absolute right-24 top-64 h-32 w-[2px] animate-float bg-gradient-to-b from-lime-400/0 via-lime-400/60 to-lime-400/0" />
        <div className="absolute left-1/2 top-24 h-2 w-2 -translate-x-1/2 rounded-full bg-sky-300/80 shadow-[0_0_12px_rgba(56,189,248,0.8)]" />
        <div className="absolute left-[30%] top-[55%] h-1.5 w-1.5 rounded-full bg-lime-300/80 shadow-[0_0_10px_rgba(132,204,22,0.7)]" />
      </div>
      <div className="absolute inset-0 noise-layer" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-16 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.5em] text-sky-300">
            Futuristic EV Mobility
          </span>
          <h1 className="font-mono text-4xl font-semibold uppercase tracking-[0.08em] text-white md:text-6xl">
            Ride The Future
          </h1>
          <div className="font-mono text-2xl font-semibold uppercase tracking-[0.6em] text-white/80 md:text-4xl">
            KIKX EV
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-300 md:text-lg">
            A cinematic electric scooter engineered for bold city riders. Precision
            performance, intelligent control, and an aura of pure velocity.
          </p>
          <div className="flex flex-wrap gap-4">
            <MagneticButton label="Book Now" href="#book" />
            <MagneticButton
              label="Explore Features"
              href="#showcase"
              variant="ghost"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1, delay: 0.2 }}
          className="relative mt-6 flex flex-col items-center justify-center"
        >
          <div className="relative flex h-[320px] w-full max-w-4xl items-center justify-center rounded-[48px] border border-white/10 bg-white/5 p-10 backdrop-blur">
            <div className="absolute inset-0 rounded-[48px] border border-sky-400/20" />
            <div className="absolute -left-16 top-10 h-36 w-36 rounded-full bg-sky-500/30 blur-[80px]" />
            <div className="absolute right-10 bottom-8 h-28 w-28 rounded-full bg-lime-400/20 blur-[70px]" />
            <svg
              viewBox="0 0 520 200"
              className="h-full w-full max-w-3xl"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="scooter" x1="0" x2="1">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#84cc16" />
                </linearGradient>
              </defs>
              <path
                d="M40 140 C120 70, 240 70, 320 120 C370 150, 430 150, 480 120"
                fill="none"
                stroke="url(#scooter)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <circle cx="120" cy="150" r="26" stroke="url(#scooter)" strokeWidth="6" fill="none" />
              <circle cx="410" cy="150" r="26" stroke="url(#scooter)" strokeWidth="6" fill="none" />
              <path
                d="M220 110 L270 60 L310 60"
                fill="none"
                stroke="url(#scooter)"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-slate-400"
        >
          <span className="h-[1px] w-12 bg-slate-700" />
          Scroll
          <span className="relative h-5 w-3 rounded-full border border-slate-600">
            <span className="absolute left-1/2 top-1 h-2 w-[2px] -translate-x-1/2 rounded-full bg-slate-500 animate-pulse" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
