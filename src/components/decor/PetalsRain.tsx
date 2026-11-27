"use client";

import { motion } from "framer-motion";

const items = Array.from({ length: 16 });

// Elegant, continuous petal rain fixed to the viewport so it drifts behind
// every section of the site while scrolling — subtle, never intercepts clicks.
export default function PetalsRain() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden>
      {items.map((_, i) => {
        const left = (i * 61.8) % 100;
        const size = 12 + (i % 4) * 5;
        const duration = 16 + (i % 6) * 4;
        const delay = (i * 1.7) % duration;
        const drift = i % 2 === 0 ? 26 : -26;
        const symbol = i % 3 === 0 ? "🌼" : i % 3 === 1 ? "🌸" : "🍃";
        return (
          <motion.span
            key={i}
            className="absolute opacity-30"
            style={{ left: `${left}%`, top: "-8%", fontSize: size }}
            animate={{
              y: ["0vh", "115vh"],
              x: [0, drift, 0],
              rotate: [0, 180, 360],
            }}
            transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
          >
            {symbol}
          </motion.span>
        );
      })}
    </div>
  );
}
