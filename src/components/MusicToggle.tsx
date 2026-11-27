// Small fixed mute/unmute control for the background music, styled to
// match the BrandBadge seal in the opposite corner.
export default function MusicToggle({
  muted,
  onToggle,
}: {
  muted: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      aria-label={muted ? "Unmute background music" : "Mute background music"}
      className="fixed bottom-4 right-4 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[var(--ivory)] border border-[var(--gold)]/60 shadow-md flex items-center justify-center text-lg hover:bg-[var(--gold)]/10 transition-colors"
    >
      {muted ? "🔇" : "🔊"}
    </button>
  );
}
