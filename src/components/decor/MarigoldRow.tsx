// A simple abstracted marigold/jasmine toran string — original shapes, not traced artwork.
export default function MarigoldRow({ className = "" }: { className?: string }) {
  const flowers = Array.from({ length: 9 });
  return (
    <svg viewBox="0 0 360 40" className={className} aria-hidden>
      <path
        d="M0 4 Q90 30 180 4 Q270 30 360 4"
        stroke="var(--leaf)"
        strokeWidth="2"
        fill="none"
      />
      {flowers.map((_, i) => {
        const x = 10 + i * 42;
        const y = 6 + 22 * Math.sin((i / (flowers.length - 1)) * Math.PI);
        const color = i % 2 === 0 ? "var(--marigold)" : "var(--gold)";
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="7" fill={color} />
            <circle r="3" fill="var(--maroon)" opacity="0.5" />
          </g>
        );
      })}
    </svg>
  );
}
