// Original stylised kuthuvilakku (traditional standing brass oil lamp) with a
// gently flickering flame, used to close the page on a traditional note.
export default function Vilakku({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 160" className={className} fill="none" aria-hidden>
      <g className="animate-flicker">
        <path d="M40 8 C 33 19, 33 29, 40 34 C 47 29, 47 19, 40 8 Z" fill="var(--marigold)" />
        <path d="M40 15 C 37 21, 37 27, 40 30 C 43 27, 43 21, 40 15 Z" fill="#fff6d8" />
      </g>

      <path d="M21 34 Q40 48 59 34 L55 43 Q40 53 25 43 Z" fill="var(--gold)" />

      <rect x="37" y="43" width="6" height="58" fill="var(--gold)" />
      <ellipse cx="40" cy="60" rx="13" ry="4" fill="var(--bronze)" />
      <ellipse cx="40" cy="80" rx="17" ry="4.2" fill="var(--gold)" />

      <rect x="34" y="101" width="12" height="36" fill="var(--bronze)" />
      <ellipse cx="40" cy="138" rx="26" ry="6" fill="var(--bronze)" />
      <path d="M14 140 Q40 153 66 140 L60 150 Q40 160 20 150 Z" fill="var(--maroon)" />
    </svg>
  );
}
