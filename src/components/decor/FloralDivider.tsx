export default function FloralDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[var(--gold)]" />
      <span className="text-[var(--gold)] text-xl leading-none">❦</span>
      <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[var(--gold)]" />
    </div>
  );
}
