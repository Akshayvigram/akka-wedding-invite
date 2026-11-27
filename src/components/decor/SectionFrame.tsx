import type { ReactNode } from "react";
import CornerFrame from "./CornerFrame";
import ArchFrame from "./ArchFrame";

export default function SectionFrame({
  children,
  className = "",
  withArch = false,
}: {
  children: ReactNode;
  className?: string;
  withArch?: boolean;
}) {
  return (
    <div className={`relative card-panel rounded-sm px-6 py-10 sm:px-12 sm:py-12 ${className}`}>
      {withArch && (
        <ArchFrame className="absolute -top-9 left-1/2 -translate-x-1/2 w-44 sm:w-56 opacity-70 pointer-events-none" />
      )}
      <CornerFrame corner="top-left" />
      <CornerFrame corner="top-right" />
      <CornerFrame corner="bottom-left" />
      <CornerFrame corner="bottom-right" />
      <div className="relative">{children}</div>
    </div>
  );
}
