"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { wedding } from "@/lib/weddingData";
import SectionFrame from "./decor/SectionFrame";
import GiftBoxIcon from "./decor/GiftBoxIcon";
import FloralDivider from "./decor/FloralDivider";
import MarigoldRow from "./decor/MarigoldRow";
import Reveal from "./motion/Reveal";

const petals = Array.from({ length: 12 });

export default function GiftBox() {
  const [open, setOpen] = useState(false);

  return (
    <section id="gift" className="px-6 py-16 sm:py-20">
      <Reveal>
        <SectionFrame withArch className="max-w-md mx-auto text-center">
          <p className="tracking-[0.3em] text-xs uppercase text-[var(--bronze)] mb-8">
            A Little Something
          </p>

          <div className="relative min-h-60 flex items-center justify-center py-2">
            {open &&
              petals.map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute top-0 text-lg select-none"
                  style={{ left: `${4 + (i / petals.length) * 92}%` }}
                  initial={{ y: -10, opacity: 0, rotate: 0 }}
                  animate={{ y: 230, opacity: [0, 1, 1, 0], rotate: 360 }}
                  transition={{
                    duration: 2.2 + (i % 4) * 0.3,
                    delay: i * 0.06,
                    ease: "easeIn",
                  }}
                >
                  {i % 2 === 0 ? "🌼" : "🌸"}
                </motion.span>
              ))}

            <AnimatePresence mode="wait">
              {!open ? (
                <motion.button
                  key="box"
                  onClick={() => setOpen(true)}
                  aria-label="Open the gift to reveal our message"
                  className="relative flex flex-col items-center cursor-pointer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    scale: 1.3,
                    rotate: 6,
                    transition: { duration: 0.45, ease: "easeIn" },
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <GiftBoxIcon className="w-32 h-32 sm:w-36 sm:h-36 drop-shadow-lg" />
                  </motion.div>
                  <span className="mt-4 text-xs uppercase tracking-[0.25em] text-[var(--gold)]">
                    Tap to Open
                  </span>
                </motion.button>
              ) : (
                <motion.div
                  key="message"
                  initial={{ opacity: 0, scale: 0.8, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 180, damping: 16 }}
                  className="relative px-4 py-2"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 blur-2xl bg-[var(--marigold)]/35 rounded-full animate-glow"
                  />
                  <MarigoldRow className="w-32 h-5 mx-auto mb-4 shimmer" />
                  <motion.p
                    className="text-2xl mb-2"
                    animate={{ scale: [1, 1.18, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    💝
                  </motion.p>
                  <h3 className="font-script text-3xl sm:text-4xl text-[var(--maroon)] mb-3">
                    With Love &amp; Gratitude
                  </h3>
                  <FloralDivider className="mb-4" />
                  <p className="font-display text-lg text-[var(--maroon-soft)] leading-relaxed max-w-xs mx-auto">
                    {wedding.giftMessage}
                  </p>
                  <MarigoldRow className="w-32 h-5 mx-auto mt-6 shimmer" />
                  <button
                    onClick={() => setOpen(false)}
                    className="mt-6 text-xs uppercase tracking-[0.2em] text-[var(--gold)] border-b border-[var(--gold)]/60 hover:text-[var(--maroon)] hover:border-[var(--maroon)]"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </SectionFrame>
      </Reveal>
    </section>
  );
}
