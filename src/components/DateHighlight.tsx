"use client";

import { motion } from "framer-motion";
import { wedding } from "@/lib/weddingData";
import SectionHeading from "./decor/SectionHeading";
import SectionFrame from "./decor/SectionFrame";
import Reveal from "./motion/Reveal";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function DateHighlight() {
  const muhurtham = wedding.events.find((e) => e.id === "muhurtham") ?? wedding.events[0];
  const target = new Date(`${muhurtham.date}T00:00:00`);
  const year = target.getFullYear();
  const month = target.getMonth();
  const highlightDay = target.getDate();

  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = target.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <section className="px-6 py-16 sm:py-20">
      <Reveal className="px-0">
        <SectionHeading eyebrow="The Date" title={monthLabel} />
      </Reveal>
      <Reveal delay={0.15}>
        <SectionFrame className="max-w-sm mx-auto">
          <div className="grid grid-cols-7 gap-2 text-center mb-3">
            {WEEKDAYS.map((d, i) => (
              <span
                key={i}
                className="text-[10px] uppercase tracking-widest text-[var(--bronze)]"
              >
                {d}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {cells.map((day, i) => {
              const isTarget = day === highlightDay;
              return (
                <div key={i} className="aspect-square flex items-center justify-center">
                  {day &&
                    (isTarget ? (
                      <motion.div
                        className="relative w-full h-full flex items-center justify-center"
                        animate={{ scale: [1, 1.14, 1] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <span className="absolute text-3xl text-red-600 drop-shadow">
                          ❤
                        </span>
                        <span className="relative z-10 text-xs font-semibold text-white">
                          {day}
                        </span>
                      </motion.div>
                    ) : (
                      <span className="text-sm text-[var(--maroon-soft)]">{day}</span>
                    ))}
                </div>
              );
            })}
          </div>
          <p className="text-center mt-6 font-display text-lg text-[var(--maroon)]">
            {wedding.heroDate}
          </p>
        </SectionFrame>
      </Reveal>
    </section>
  );
}
