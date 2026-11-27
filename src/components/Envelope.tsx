"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { wedding } from "@/lib/weddingData";
import FloralDivider from "./decor/FloralDivider";
import Vilakku from "./decor/Vilakku";
import MarigoldRow from "./decor/MarigoldRow";
import CornerFrame from "./decor/CornerFrame";
import ArchFrame from "./decor/ArchFrame";

const petals = Array.from({ length: 10 });

export default function Envelope({
  onOpen,
  onPlayMusic,
}: {
  onOpen: () => void;
  onPlayMusic?: () => void;
}) {
  const [closing, setClosing] = useState(false);

  function handleOpen() {
    setClosing(true);
    // fire inside the click handler itself so it still counts as
    // user-initiated for the browser's audio-autoplay policy
    onPlayMusic?.();
    setTimeout(onOpen, 650);
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-paper px-6 overflow-hidden ${
        closing ? "envelope-closing" : ""
      }`}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {petals.map((_, i) => {
          const left = (i * 37) % 100;
          const duration = 9 + (i % 5) * 2.5;
          const delay = (i * 1.3) % duration;
          const drift = i % 2 === 0 ? 18 : -18;
          return (
            <motion.span
              key={i}
              className="absolute top-0 text-base opacity-40 select-none"
              style={{ left: `${left}%` }}
              animate={{ y: ["-5vh", "105vh"], x: [0, drift, 0], rotate: [0, 360] }}
              transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
            >
              {i % 3 === 0 ? "🌼" : i % 3 === 1 ? "🌸" : "🍃"}
            </motion.span>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md text-center py-16 px-8 card-panel rounded-sm"
      >
        <ArchFrame className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 opacity-70 pointer-events-none" />
        <CornerFrame corner="top-left" />
        <CornerFrame corner="top-right" />
        <CornerFrame corner="bottom-left" />
        <CornerFrame corner="bottom-right" />

        <MarigoldRow className="w-48 h-6 mx-auto mb-6 mt-2 shimmer" />

        <div className="flex justify-center gap-6 mb-6">
          <Vilakku className="w-10 h-16 opacity-90" />
          <Vilakku className="w-10 h-16 opacity-90 scale-x-[-1]" />
        </div>

        <p className="tracking-[0.3em] text-xs uppercase text-[var(--bronze)] mb-3">
          {wedding.inviteMessage}
        </p>

        <div className="relative inline-block">
          <span
            aria-hidden
            className="absolute inset-0 -z-10 blur-2xl bg-[var(--marigold)]/30 rounded-full animate-glow"
          />
          <Image
            src="/icon.png"
            alt={wedding.coupleShort}
            width={500}
            height={500}
            priority
            className="relative w-36 h-36 sm:w-44 sm:h-44 object-contain mx-auto"
          />
        </div>

        <FloralDivider className="my-5" />

        <p className="font-display text-xl text-[var(--maroon-soft)]">{wedding.heroDate}</p>

        <MarigoldRow className="w-36 h-5 mx-auto mt-6 opacity-80" />

        <motion.button
          onClick={handleOpen}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          animate={{ boxShadow: ["0 0 0 0 rgba(184,135,46,0.35)", "0 0 0 10px rgba(184,135,46,0)"] }}
          transition={{ boxShadow: { duration: 2, repeat: Infinity, ease: "easeOut" } }}
          className="mt-8 inline-flex items-center gap-2 px-8 py-3 rounded-full border border-[var(--gold)] text-[var(--maroon)] uppercase tracking-[0.2em] text-sm hover:bg-[var(--gold)] hover:text-white transition-colors"
        >
          Open
        </motion.button>
      </motion.div>
    </div>
  );
}
