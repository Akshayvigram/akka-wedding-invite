import { wedding } from "@/lib/weddingData";
import SectionHeading from "./decor/SectionHeading";
import Vilakku from "./decor/Vilakku";
import SacredFire from "./decor/SacredFire";
import Reveal from "./motion/Reveal";

const eventIcons: Record<string, typeof Vilakku> = {
  reception: Vilakku,
  muhurtham: SacredFire,
};

function toCalendarDate(date: string, time: string) {
  return `${date.replace(/-/g, "")}T${time.replace(":", "")}00`;
}

function calendarLink(ev: (typeof wedding.events)[number]) {
  const start = toCalendarDate(ev.date, ev.time);
  const [h, m] = ev.time.split(":").map(Number);
  const endHour = String(h + 2).padStart(2, "0");
  const end = toCalendarDate(ev.date, `${endHour}:${String(m).padStart(2, "0")}`);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${ev.title} - ${wedding.coupleShort}`,
    dates: `${start}/${end}`,
    details: ev.note,
    location: wedding.venue.address,
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

export default function Schedule() {
  return (
    <section id="schedule" className="px-6 py-16 sm:py-20 bg-[var(--ivory-deep)]/60">
      <Reveal className="px-0">
        <SectionHeading eyebrow="Wedding Events" title="Celebration Timeline" />
      </Reveal>
      <div className="max-w-xl mx-auto space-y-6">
        {wedding.events.map((ev, i) => {
          const Icon = eventIcons[ev.id] ?? Vilakku;
          return (
          <Reveal key={ev.id} delay={i * 0.12}>
            <div className="card-panel rounded-sm p-4 sm:p-6 flex items-center gap-3 sm:gap-5">
              <Icon className="w-8 h-12 sm:w-10 sm:h-14 shrink-0" />
              <div className="flex-1">
                <p className="font-display text-2xl text-[var(--maroon)]">{ev.title}</p>
                {ev.subtitle && (
                  <p className="text-xs uppercase tracking-widest text-[var(--bronze)]">
                    {ev.subtitle}
                  </p>
                )}
                <p className="text-sm text-[var(--maroon-soft)] mt-1">
                  {ev.displayDate} &middot; {ev.displayTime}
                </p>
                <p className="text-sm text-[var(--bronze)] mt-1">{ev.note}</p>
                <a
                  href={calendarLink(ev)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-xs uppercase tracking-[0.2em] text-[var(--gold)] border-b border-[var(--gold)] hover:text-[var(--maroon)] hover:border-[var(--maroon)]"
                >
                  Add to Calendar
                </a>
              </div>
            </div>
          </Reveal>
          );
        })}
      </div>
    </section>
  );
}
