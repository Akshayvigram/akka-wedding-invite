type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const rotation: Record<Corner, string> = {
  "top-left": "rotate-0",
  "top-right": "rotate-90",
  "bottom-right": "rotate-180",
  "bottom-left": "-rotate-90",
};

const position: Record<Corner, string> = {
  "top-left": "top-2 left-2",
  "top-right": "top-2 right-2",
  "bottom-right": "bottom-2 right-2",
  "bottom-left": "bottom-2 left-2",
};

// Hand-drawn paisley / mango-leaf style corner flourish, original line art.
export default function CornerFrame({ corner }: { corner: Corner }) {
  return (
    <svg
      className={`absolute ${position[corner]} ${rotation[corner]} w-12 h-12 sm:w-16 sm:h-16 text-[var(--gold)] opacity-80`}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden
    >
      <path
        d="M6 6 C 30 6, 40 10, 40 28 C 40 42, 30 48, 18 44 C 28 54, 50 50, 54 30 C 58 14, 48 6, 94 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="40" cy="28" r="3" fill="currentColor" />
      <path d="M6 6 L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
