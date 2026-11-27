import Image from "next/image";
import { wedding } from "@/lib/weddingData";
import FloralDivider from "./decor/FloralDivider";
import MarigoldRow from "./decor/MarigoldRow";
import Toran from "./decor/Toran";
import SectionFrame from "./decor/SectionFrame";
import Reveal from "./motion/Reveal";

export default function SaveTheDate() {
  return (
    <section id="home" className="relative px-6 pt-16 pb-16 text-center">
      <Reveal>
        <SectionFrame withArch className="max-w-2xl mx-auto">
          <div className="relative z-10">
            <Image
              src="/icon.png"
              alt={wedding.coupleShort}
              width={500}
              height={500}
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain mx-auto mb-2"
            />

            <Toran className="w-full max-w-sm mx-auto mb-2" />

            <p className="tracking-[0.35em] text-xs sm:text-sm uppercase text-[var(--bronze)] mb-4">
              Save the Date
            </p>

            <div className="relative inline-block px-4">
              <span
                aria-hidden
                className="absolute inset-0 -z-10 blur-2xl bg-[var(--marigold)]/30 rounded-full animate-glow"
              />
              <h1
                className="relative font-script text-[var(--maroon)] leading-tight"
                style={{ fontSize: "clamp(2rem, 11vw, 4.5rem)" }}
              >
                <span className="block whitespace-nowrap">{wedding.groom.fullName}</span>
                <span
                  className="block text-[var(--gold)]"
                  style={{ fontSize: "clamp(1.2rem, 5.5vw, 2.25rem)" }}
                >
                  &amp;
                </span>
                <span className="block whitespace-nowrap">{wedding.bride.fullName}</span>
              </h1>
            </div>

            <FloralDivider className="my-6" />

            <p className="font-display text-lg text-[var(--maroon-soft)] max-w-xl mx-auto">
              {wedding.announceMessage}
            </p>

            <MarigoldRow className="w-56 h-6 mx-auto my-8" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-xl mx-auto text-sm">
              <div>
                <p className="uppercase tracking-[0.2em] text-xs text-[var(--bronze)] mb-2">
                  Groom&apos;s Parents
                </p>
                <p className="font-display text-lg">Mr. &amp; Mrs. {wedding.groom.father}</p>
                <p className="font-display text-lg">{wedding.groom.mother}</p>
                <p className="text-[var(--bronze)] mt-1">{wedding.groom.hometown}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.2em] text-xs text-[var(--bronze)] mb-2">
                  Bride&apos;s Parents
                </p>
                <p className="font-display text-lg">Mr. &amp; Mrs. {wedding.bride.father}</p>
                <p className="font-display text-lg">{wedding.bride.mother}</p>
                <p className="text-[var(--bronze)] mt-1">{wedding.bride.hometown}</p>
              </div>
            </div>
          </div>
        </SectionFrame>
      </Reveal>
    </section>
  );
}
