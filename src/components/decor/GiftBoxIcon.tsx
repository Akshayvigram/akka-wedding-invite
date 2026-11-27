// Original stylised gift box with ribbon + bow, matching the maroon/gold/marigold palette.
export default function GiftBoxIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden>
      <rect x="18" y="52" width="84" height="56" rx="4" fill="var(--maroon)" />
      <rect x="18" y="52" width="84" height="56" rx="4" stroke="var(--gold)" strokeWidth="2" />
      <rect x="52" y="52" width="16" height="56" fill="var(--gold)" />
      <path
        d="M14 36 Q60 20 106 36 L102 54 L18 54 Z"
        fill="var(--maroon-soft)"
        stroke="var(--gold)"
        strokeWidth="2"
      />
      <rect x="52" y="20" width="16" height="34" fill="var(--gold)" />
      <path
        d="M60 24 C 40 4, 10 10, 20 28 C 30 38, 50 30, 60 24 Z"
        fill="var(--marigold)"
        stroke="var(--gold)"
        strokeWidth="1.5"
      />
      <path
        d="M60 24 C 80 4, 110 10, 100 28 C 90 38, 70 30, 60 24 Z"
        fill="var(--marigold)"
        stroke="var(--gold)"
        strokeWidth="1.5"
      />
      <circle cx="60" cy="24" r="5" fill="var(--maroon)" />
    </svg>
  );
}
