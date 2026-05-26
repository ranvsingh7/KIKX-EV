"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BookingSection from "./components/sections/BookingSection";
import ConfigurationSection from "./components/sections/ConfigurationSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import FooterSection from "./components/sections/FooterSection";
import HeroSection from "./components/sections/HeroSection";
import PerformanceSection from "./components/sections/PerformanceSection";
import ScooterShowcaseSection from "./components/sections/ScooterShowcaseSection";
import SmartFeaturesSection from "./components/sections/SmartFeaturesSection";
import SpecificationsSection from "./components/sections/SpecificationsSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import CustomCursor from "./components/ui/CustomCursor";
import LoadingScreen from "./components/ui/LoadingScreen";
import MobileMenu from "./components/ui/MobileMenu";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col">
      <CustomCursor />
      <LoadingScreen isVisible={isLoading} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <header className="fixed top-0 z-[60] w-full border-b border-white/5 bg-black/40 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <div className="text-sm font-semibold uppercase tracking-[0.6em] text-white">
            KIKX EV
          </div>
          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.3em] text-slate-300 md:flex">
            <a href="#showcase" className="transition hover:text-white">
              Showcase
            </a>
            <a href="#configuration" className="transition hover:text-white">
              Config
            </a>
            <a href="#performance" className="transition hover:text-white">
              Performance
            </a>
            <a href="#smart" className="transition hover:text-white">
              Smart
            </a>
            <a href="#specs" className="transition hover:text-white">
              Specs
            </a>
            <a href="#book" className="transition hover:text-white">
              Book
            </a>
          </nav>
          <button
            onClick={() => setIsMenuOpen(true)}
            className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white md:hidden"
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {!isLoading ? (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col"
          >
            <HeroSection />
            <ScooterShowcaseSection />
            <ConfigurationSection />
            <PerformanceSection />
            <SmartFeaturesSection />
            <ExperienceSection />
            <SpecificationsSection />
            <TestimonialsSection />
            <BookingSection />
            <FooterSection />
          </motion.main>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
