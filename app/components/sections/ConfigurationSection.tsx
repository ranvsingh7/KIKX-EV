"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";

const gallery = [
  {
    src: "/pdf-assets/catalogue-01-p1.png",
    title: "ASAIR",
    subtitle: "Single Light",
  },
  {
    src: "/pdf-assets/catalogue-02-p3.png",
    title: "DRL Edition",
    subtitle: "Single Light",
  },
  {
    src: "/pdf-assets/catalogue-03-p5.png",
    title: "ASAIR",
    subtitle: "Sport Trim",
  },
  {
    src: "/pdf-assets/catalogue-04-p7.png",
    title: "HARINAH",
    subtitle: "Beauty with Aura",
  },
  {
    src: "/pdf-assets/catalogue-05-p10.png",
    title: "HARINAH",
    subtitle: "Double Light",
  },
  {
    src: "/pdf-assets/catalogue-06-p12.png",
    title: "ZERA",
    subtitle: "Hop into Happiness",
  },
];

const configuration = [
  { label: "LED", value: "Single / Double Light" },
  { label: "Tyres", value: "10/10 inch, 12/10 inch" },
  { label: "Brakes", value: "Disc / Drum" },
  { label: "Controller", value: "48V / 60V / 72V" },
  { label: "Charger", value: "4A (Lead Acid) / 6A (Li)" },
  { label: "Charging Time", value: "7-8 hrs (Lead) / 3-4 hrs (Li)" },
  { label: "Battery", value: "Lead / Graphene / Lithium" },
  { label: "Warranty", value: "Motor, Controller, Charger - 1 Year" },
  { label: "Graphene Warranty", value: "12 Months" },
  { label: "Free Tool Kit", value: "Conditions apply" },
];

const mileage = [
  { label: "Lead 48V32AH", value: "56 kms" },
  { label: "Lead 60V32AH", value: "70 kms" },
  { label: "Lead 72V32AH", value: "75 kms" },
  { label: "Lead 48V34AH", value: "70 kms" },
  { label: "Lead 60V34AH", value: "70 kms" },
  { label: "Lead 72V34AH", value: "75 kms" },
  { label: "Lithium 60V32AH", value: "75-80 kms (Warranty 36/15M)" },
  { label: "Lithium 72V30AH", value: "90-95 kms (Warranty 36/15M)" },
];

export default function ConfigurationSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="configuration" className="relative py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Configuration"
            title="Catalog Variants"
            description="Real models and configurations from the KIKX EV catalogue."
          />
          <a
            href="/kikx-catalogue.pdf"
            download
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:border-sky-300 hover:text-sky-200"
          >
            Download Catalogue
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {gallery.map((item) => (
            <motion.div
              key={item.src}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={item.src}
                  alt={`${item.title} scooter`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-xs uppercase tracking-[0.3em] text-sky-300">
                    {item.subtitle}
                  </div>
                  <div className="text-lg font-semibold uppercase tracking-[0.2em] text-white">
                    {item.title}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-[0.4em] text-slate-300">
              Core Configuration
            </div>
            <div className="mt-6 grid gap-4">
              {configuration.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-6 border-b border-white/10 pb-3 text-sm"
                >
                  <span className="uppercase tracking-[0.2em] text-slate-400">
                    {item.label}
                  </span>
                  <span className="text-right text-slate-200">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-[0.4em] text-slate-300">
              Mileage Guide
            </div>
            <div className="mt-6 grid gap-4">
              {mileage.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-6 border-b border-white/10 pb-3 text-sm"
                >
                  <span className="uppercase tracking-[0.2em] text-slate-400">
                    {item.label}
                  </span>
                  <span className="text-right text-slate-200">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
