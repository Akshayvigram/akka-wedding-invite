import FloralDivider from "./FloralDivider";
import ArchFrame from "./ArchFrame";

export default function SectionHeading({
  eyebrow,
  title,
  withArch = true,
}: {
  eyebrow?: string;
  title: string;
  withArch?: boolean;
}) {
  return (
    <div className="relative text-center mb-10 pt-6">
      {withArch && (
        <ArchFrame className="absolute -top-2 left-1/2 -translate-x-1/2 w-36 sm:w-44 opacity-60 pointer-events-none" />
      )}
      {eyebrow && (
        <p className="relative tracking-[0.3em] text-xs sm:text-sm uppercase text-[var(--bronze)] mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="relative font-display text-3xl sm:text-4xl text-[var(--maroon)]">{title}</h2>
      <FloralDivider className="mt-4" />
    </div>
  );
}
