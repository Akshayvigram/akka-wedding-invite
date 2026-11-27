function Marigold({ cx, cy }: { cx: number; cy: number }) {
  const petals = Array.from({ length: 8 });
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {petals.map((_, i) => (
        <ellipse
          key={i}
          cx={0}
          cy={-6.5}
          rx="3.1"
          ry="5"
          fill="var(--marigold)"
          transform={`rotate(${(360 / petals.length) * i})`}
          opacity="0.95"
        />
      ))}
      <circle r="3.2" fill="var(--maroon)" />
    </g>
  );
}

function Jasmine({ cx, cy }: { cx: number; cy: number }) {
  const dots: [number, number][] = [
    [0, -5],
    [4.6, 1.6],
    [-4.6, 1.6],
    [0, 5.2],
  ];
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {dots.map(([dx, dy], i) => (
        <circle
          key={i}
          cx={dx}
          cy={dy}
          r="2.6"
          fill="#fffdf3"
          stroke="var(--gold)"
          strokeWidth="0.6"
        />
      ))}
      <circle r="1.4" fill="var(--gold)" />
    </g>
  );
}

function Leaf({ cx, cy, rotate }: { cx: number; cy: number; rotate: number }) {
  return (
    <path
      d="M0 0 C 6 -3, 10 -10, 6 -18 C 2 -10, -2 -3, 0 0 Z"
      fill="var(--leaf)"
      transform={`translate(${cx} ${cy}) rotate(${rotate})`}
      opacity="0.9"
    />
  );
}

// Full-height decorative vine border — original tiled pattern of marigold and
// jasmine flowers strung along a leafy mango-leaf vine, reinforcing the
// mandap theme along both edges of the page on larger screens.
export default function SideVine({ side }: { side: "left" | "right" }) {
  const id = `vine-${side}`;
  return (
    <div
      aria-hidden
      className={
        side === "right"
          ? "hidden lg:block fixed inset-y-0 right-0 w-16 xl:w-20 z-0 opacity-65 pointer-events-none scale-x-[-1]"
          : "hidden lg:block fixed inset-y-0 left-0 w-16 xl:w-20 z-0 opacity-65 pointer-events-none"
      }
    >
      <div className="h-full w-full animate-sway" style={{ transformOrigin: "top center" }}>
        <svg width="100%" height="100%" preserveAspectRatio="none">
          <defs>
            <pattern id={id} width="60" height="260" patternUnits="userSpaceOnUse">
              <path
                d="M30 0 C 8 30, 52 60, 30 90 C 8 120, 52 150, 30 180 C 8 210, 52 240, 30 260"
                stroke="var(--leaf)"
                strokeWidth="2.5"
                fill="none"
              />
              <Leaf cx={30} cy={18} rotate={30} />
              <Leaf cx={30} cy={78} rotate={-150} />
              <Leaf cx={30} cy={138} rotate={30} />
              <Leaf cx={30} cy={198} rotate={-150} />
              <Leaf cx={30} cy={48} rotate={-50} />
              <Leaf cx={30} cy={108} rotate={130} />
              <Leaf cx={30} cy={168} rotate={-50} />
              <Leaf cx={30} cy={228} rotate={130} />
              <Marigold cx={30} cy={30} />
              <Jasmine cx={30} cy={90} />
              <Marigold cx={30} cy={150} />
              <Jasmine cx={30} cy={210} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      </div>
    </div>
  );
}
