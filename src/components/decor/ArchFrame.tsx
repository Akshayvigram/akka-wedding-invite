// Ornate gilded cusped-arch frame with hanging bead accents, built from
// scratch (not a copied asset).
export default function ArchFrame({ className = "" }: { className?: string }) {
  const beads = [60, 105, 150, 195, 240];
  return (
    <svg viewBox="0 0 300 170" className={className} fill="none" aria-hidden>
      <path
        d="M10 170 L10 90 C10 40 60 10 150 10 C240 10 290 40 290 90 L290 170"
        stroke="var(--gold)"
        strokeWidth="3"
      />
      <path
        d="M30 170 L30 92 C30 52 75 28 150 28 C225 28 270 52 270 92 L270 170"
        stroke="var(--gold)"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <path
        d="M46 170 L46 96 C46 64 85 44 150 44 C215 44 254 64 254 96 L254 170"
        stroke="var(--marigold)"
        strokeWidth="1"
        opacity="0.45"
      />
      <circle cx="150" cy="18" r="5" fill="var(--marigold)" />
      <circle cx="105" cy="24" r="3.5" fill="var(--gold)" />
      <circle cx="195" cy="24" r="3.5" fill="var(--gold)" />
      <circle cx="70" cy="40" r="3" fill="var(--marigold)" />
      <circle cx="230" cy="40" r="3" fill="var(--marigold)" />
      {beads.map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 === 0 ? 46 : 36})`}>
          <line x1="0" y1="0" x2="0" y2="10" stroke="var(--gold)" strokeWidth="1" />
          <circle cy="13" r="2.5" fill="var(--marigold)" />
        </g>
      ))}
    </svg>
  );
}
