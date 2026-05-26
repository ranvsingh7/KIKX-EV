"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";

const tabs = ["Electrical", "Charging", "Build"] as const;

const specs = {
  Electrical: [
    { label: "Controller", value: "48V / 60V / 72V" },
    { label: "Battery", value: "Lead / Graphene / Lithium" },
    { label: "LED", value: "Single / Double Light" },
  ],
  Charging: [
    { label: "Charger", value: "4A (Lead Acid) / 6A (Li)" },
    { label: "Charging Time", value: "7-8 hrs (Lead) / 3-4 hrs (Li)" },
    { label: "Warranty", value: "Motor, Controller, Charger - 1 Year" },
  ],
  Build: [
    { label: "Tyres", value: "10/10 inch, 12/10 inch" },
    { label: "Brakes", value: "Disc / Drum" },
    { label: "Graphene Warranty", value: "12 Months" },
  ],
} as const;

export default function SpecificationsSection() {
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Electrical");
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="specs" className="relative py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 md:px-10">
        <SectionHeading
          eyebrow="Specifications"
          title="Future Proof Engineering"
          description="Precision specifications and advanced controls tuned for effortless city dominance."
        />

        <div className="flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setExpanded(0);
              }}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
                activeTab === tab
                  ? "border-sky-300 bg-sky-400/10 text-white"
                  : "border-white/10 text-slate-400 hover:border-white/30 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
          className="grid gap-4"
        >
          {specs[activeTab].map((item, index) => (
            <div
              key={item.label}
              className="rounded-3xl border border-white/10 bg-white/5 px-6 py-4"
            >
              <button
                onClick={() => setExpanded(expanded === index ? null : index)}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="text-sm uppercase tracking-[0.3em] text-white">
                  {item.label}
                </span>
                <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  {expanded === index ? "Close" : "Details"}
                </span>
              </button>
              {expanded === index ? (
                <div className="mt-4 text-base font-semibold text-slate-200">
                  {item.value}
                </div>
              ) : null}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
