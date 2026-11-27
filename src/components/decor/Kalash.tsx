// Original simplified vector of a kalash (ceremonial pot with coconut and mango leaves).
export default function Kalash({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 110"
      className={className}
      fill="none"
      aria-hidden
    >
      {/* mango leaves */}
      <path d="M40 30 C 30 10, 15 6, 6 8 C 14 18, 22 26, 34 34 Z" fill="var(--leaf)" />
      <path d="M40 30 C 50 10, 65 6, 74 8 C 66 18, 58 26, 46 34 Z" fill="var(--leaf)" />
      <path d="M40 28 C 36 12, 38 4, 40 0 C 42 4, 44 12, 40 28 Z" fill="var(--leaf)" />
      {/* coconut */}
      <circle cx="40" cy="30" r="12" fill="var(--maroon)" />
      <path d="M32 26 Q40 22 48 26" stroke="var(--gold)" strokeWidth="1.5" fill="none" />
      {/* pot */}
      <path
        d="M18 46 Q40 36 62 46 L58 94 Q40 104 22 94 Z"
        fill="var(--gold)"
        opacity="0.9"
      />
      <path d="M18 46 Q40 56 62 46" stroke="var(--maroon)" strokeWidth="2" fill="none" />
      <path d="M24 64 Q40 70 56 64" stroke="var(--maroon)" strokeWidth="1.5" fill="none" opacity="0.6" />
      <path d="M22 80 Q40 86 58 80" stroke="var(--maroon)" strokeWidth="1.5" fill="none" opacity="0.6" />
    </svg>
  );
}
