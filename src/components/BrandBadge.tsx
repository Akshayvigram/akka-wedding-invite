import Image from "next/image";
import { wedding } from "@/lib/weddingData";

// Small fixed seal-style badge that stays in the corner while scrolling
// through the opened invite, carrying the couple's monogram.
export default function BrandBadge() {
  return (
    <div className="fixed bottom-4 left-4 z-40 pointer-events-none">
      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[var(--ivory)] border border-[var(--gold)]/60 shadow-md flex items-center justify-center overflow-hidden">
        <Image
          src="/icon.png"
          alt={wedding.coupleShort}
          width={500}
          height={500}
          className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
        />
      </div>
    </div>
  );
}
