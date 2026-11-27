import { wedding } from "@/lib/weddingData";
import MarigoldRow from "./decor/MarigoldRow";
import Vilakku from "./decor/Vilakku";
import Reveal from "./motion/Reveal";

export default function Footer() {
  return (
    <footer className="relative px-6 pt-16 pb-14 text-center border-t border-[var(--gold)]/30 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--marigold)]/15 to-transparent pointer-events-none"
      />

      <Reveal y={16}>
        <div className="relative flex flex-col sm:flex-row items-center sm:items-end justify-center gap-4 sm:gap-10">
          <Vilakku className="w-8 sm:w-12 h-auto opacity-90 shrink-0" />

          <div>
            <MarigoldRow className="w-40 h-5 mx-auto mb-4 opacity-80" />
            <p className="font-script text-3xl sm:text-4xl text-[var(--maroon)] mb-2">
              Vijay &amp; Sivadharshini
            </p>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--bronze)]">
              {wedding.heroDate} &middot; Samayapuram
            </p>
            <p className="text-sm text-[var(--maroon-soft)] mt-4 max-w-sm mx-auto">
              With heartfelt gratitude for being part of our journey.
            </p>
          </div>

          <Vilakku className="w-8 sm:w-12 h-auto opacity-90 shrink-0 scale-x-[-1]" />
        </div>
      </Reveal>
    </footer>
  );
}
