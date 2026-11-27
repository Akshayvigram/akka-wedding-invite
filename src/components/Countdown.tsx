"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { wedding } from "@/lib/weddingData";
import SectionHeading from "./decor/SectionHeading";
import SectionFrame from "./decor/SectionFrame";
import Reveal from "./motion/Reveal";

function getTimeLeft(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function Countdown() {
  const muhurtham = wedding.events.find((e) => e.id === "muhurtham") ?? wedding.events[0];
  const target = new Date(`${muhurtham.date}T${muhurtham.time}:00`);
  const [time, setTime] = useState(() => getTimeLeft(target));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const units: [string, number][] = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Minutes", time.minutes],
    ["Seconds", time.seconds],
  ];

  return (
    <section className="px-6 py-16 sm:py-20">
      <Reveal className="px-0">
        <SectionHeading eyebrow="Counting Down To" title="Our Big Day" />
      </Reveal>
      <Reveal delay={0.15}>
        <SectionFrame className="max-w-xl mx-auto">
          <div className="flex justify-center gap-4 sm:gap-8 flex-wrap">
            {units.map(([label, value], i) => (
              <motion.div
                key={label}
                className="rounded-full w-20 h-20 sm:w-24 sm:h-24 flex flex-col items-center justify-center border border-[var(--gold)]/50 bg-[var(--ivory)]"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="font-display text-2xl sm:text-3xl text-[var(--maroon)]">
                  {String(value).padStart(2, "0")}
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[var(--bronze)]">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </SectionFrame>
      </Reveal>
    </section>
  );
}
