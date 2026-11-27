// Simplified, respectful iconographic emblem of Lord Ganesha, in the same
// gold/maroon palette as the rest of the invite — the customary auspicious
// opening mark on a Hindu wedding invitation.
export default function GaneshaEmblem({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden>
      <path d="M50 6 L58 20 L42 20 Z" fill="var(--gold)" />
      <circle cx="50" cy="8" r="3" fill="var(--marigold)" />

      <circle cx="25" cy="40" r="17" fill="var(--maroon)" />
      <circle cx="75" cy="40" r="17" fill="var(--maroon)" />
      <circle cx="25" cy="40" r="9.5" fill="var(--gold)" opacity="0.45" />
      <circle cx="75" cy="40" r="9.5" fill="var(--gold)" opacity="0.45" />

      <circle cx="50" cy="42" r="23" fill="var(--maroon)" />

      <path d="M50 26 L53.5 32 L46.5 32 Z" fill="var(--marigold)" />
      <circle cx="42" cy="38" r="2.4" fill="var(--ivory)" />
      <circle cx="58" cy="38" r="2.4" fill="var(--ivory)" />

      <path
        d="M50 58 C 46 70, 55 76, 50 85 C 46 91, 38 89, 36 83"
        stroke="var(--gold)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="36" cy="83" r="3.5" fill="var(--marigold)" />
    </svg>
  );
}
