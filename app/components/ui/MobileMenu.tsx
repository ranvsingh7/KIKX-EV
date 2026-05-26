"use client";

import { AnimatePresence, motion } from "framer-motion";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

const navLinks = [
  { label: "Showcase", href: "#showcase" },
  { label: "Config", href: "#configuration" },
  { label: "Performance", href: "#performance" },
  { label: "Smart", href: "#smart" },
  { label: "Specs", href: "#specs" },
  { label: "Book", href: "#book" },
];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur"
        >
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute left-4 right-4 top-20 rounded-3xl border border-white/10 bg-[#0b0f1a] p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm uppercase tracking-[0.4em] text-sky-300">
                Menu
              </span>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em]"
              >
                Close
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={onClose}
                  className="rounded-2xl border border-white/10 px-4 py-3 text-sm uppercase tracking-[0.3em] text-white/80 transition hover:border-sky-300 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
