// Original stylised Agni/homam fire over a havan kund — fitting for the
// Muhurtham (sacred fire wedding ceremony) rather than a generic icon.
export default function SacredFire({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 110" className={className} fill="none" aria-hidden>
      <path d="M14 90 L66 90 L58 104 L22 104 Z" fill="var(--bronze)" />
      <rect x="18" y="80" width="44" height="12" fill="var(--gold)" />

      <g className="animate-flicker">
        <path d="M40 18 C 27 36, 29 54, 40 64 C 51 54, 53 36, 40 18 Z" fill="var(--marigold)" />
        <path
          d="M25 42 C 18 52, 20 62, 29 68 C 33 59, 31 48, 25 42 Z"
          fill="var(--maroon-soft)"
          opacity="0.85"
        />
        <path
          d="M55 42 C 62 52, 60 62, 51 68 C 47 59, 49 48, 55 42 Z"
          fill="var(--maroon-soft)"
          opacity="0.85"
        />
        <path d="M40 32 C 35 40, 36 50, 40 56 C 44 50, 45 40, 40 32 Z" fill="#fff6d8" />
      </g>
    </svg>
  );
}
