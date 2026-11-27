import { wedding } from "@/lib/weddingData";
import SectionHeading from "./decor/SectionHeading";
import SectionFrame from "./decor/SectionFrame";
import Reveal from "./motion/Reveal";

export default function VenueInfo() {
  const query = encodeURIComponent(wedding.venue.mapQuery);
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${query}`;
  const embedSrc = `https://www.google.com/maps?q=${query}&output=embed`;

  return (
    <section id="venue" className="px-6 py-16 sm:py-20">
      <Reveal className="px-0">
        <SectionHeading eyebrow="Venue" title={wedding.venue.name} />
      </Reveal>

      <Reveal delay={0.15}>
        <SectionFrame className="max-w-2xl mx-auto text-center">
          <p className="text-[var(--maroon-soft)] mb-6">{wedding.venue.address}</p>

          <div className="rounded-sm overflow-hidden border border-[var(--gold)]/40 shadow-sm mb-6">
            <iframe
              title="Venue map"
              src={embedSrc}
              width="100%"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>

          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[var(--gold)] uppercase tracking-[0.2em] text-sm text-[var(--maroon)] hover:bg-[var(--gold)] hover:text-white transition-colors"
          >
            Get Directions
          </a>
        </SectionFrame>
      </Reveal>
    </section>
  );
}
