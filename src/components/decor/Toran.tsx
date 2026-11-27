// Hanging marigold-and-bell garland (toran), as draped over a mandap entrance.
export default function Toran({ className = "" }: { className?: string }) {
  const flowers = [50, 150, 250, 350];
  const bells = [100, 200, 300];
  return (
    <svg viewBox="0 0 400 72" className={className} fill="none" aria-hidden>
      <path
        d="M0 6 Q50 50 100 10 Q150 50 200 10 Q250 50 300 10 Q350 50 400 6"
        stroke="var(--leaf)"
        strokeWidth="2"
        fill="none"
      />
      {flowers.map((x) => (
        <g key={x} transform={`translate(${x} 36)`}>
          <circle r="10" fill="var(--marigold)" />
          <circle r="6" fill="var(--gold)" />
          <circle r="2.5" fill="var(--maroon)" />
          <path d="M-11 0 q-9 -6 -15 2" stroke="var(--leaf)" strokeWidth="1.5" fill="none" />
          <path d="M11 0 q9 -6 15 2" stroke="var(--leaf)" strokeWidth="1.5" fill="none" />
        </g>
      ))}
      {bells.map((x) => (
        <g key={x} transform={`translate(${x} 14)`}>
          <line x1="0" y1="-8" x2="0" y2="0" stroke="var(--gold)" strokeWidth="1" />
          <path d="M-4 0 L4 0 L3 10 Q0 14 -3 10 Z" fill="var(--gold)" />
          <circle cy="13" r="1.5" fill="var(--maroon)" />
        </g>
      ))}
    </svg>
  );
}
