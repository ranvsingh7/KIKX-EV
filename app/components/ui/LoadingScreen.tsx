"use client";

import { motion } from "framer-motion";

type LoadingScreenProps = {
  isVisible: boolean;
};

export default function LoadingScreen({ isVisible }: LoadingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-[#05060a] ${
        isVisible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-2xl font-semibold uppercase tracking-[0.6em] text-white"
        >
          KIKX EV
        </motion.div>
        <motion.div
          className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            className="h-full w-1/2 bg-gradient-to-r from-sky-400 via-cyan-300 to-lime-300"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
