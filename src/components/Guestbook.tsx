"use client";

import { useEffect, useState } from "react";
import { dataStore, type WishEntry } from "@/lib/storage";
import SectionHeading from "./decor/SectionHeading";
import SectionFrame from "./decor/SectionFrame";
import Reveal from "./motion/Reveal";

export default function Guestbook() {
  const [wishes, setWishes] = useState<WishEntry[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // localStorage is only available post-mount; start empty on the server
  // render to keep hydration consistent, then hydrate from the browser.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWishes(dataStore.listWishes());
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    dataStore.addWish({ name: name.trim(), message: message.trim() });
    setWishes(dataStore.listWishes());
    setName("");
    setMessage("");
  }

  return (
    <section id="guestbook" className="px-6 py-16 sm:py-20">
      <Reveal className="px-0">
        <SectionHeading eyebrow="Leave Your Blessings" title="Wishes for the Couple" />
      </Reveal>

      <div className="max-w-xl mx-auto">
        <Reveal delay={0.1}>
          <SectionFrame className="mb-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                className="w-full bg-transparent border-b border-[var(--gold)]/60 py-2 focus:outline-none focus:border-[var(--maroon)]"
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your wishes for the couple..."
                rows={3}
                required
                className="w-full bg-transparent border-b border-[var(--gold)]/60 py-2 focus:outline-none focus:border-[var(--maroon)] resize-none"
              />
              <button
                type="submit"
                className="px-6 py-2 rounded-full bg-[var(--gold)] text-white uppercase tracking-[0.2em] text-xs hover:bg-[var(--maroon)] transition-colors"
              >
                Sign Guestbook
              </button>
            </form>
          </SectionFrame>
        </Reveal>

        {wishes.length === 0 ? (
          <p className="text-center text-[var(--bronze)] text-sm">
            Be the first to leave a wish for the couple.
          </p>
        ) : (
          <div className="space-y-4">
            {wishes.map((w, i) => (
              <Reveal key={w.id} delay={i * 0.08} y={14}>
                <div className="card-panel rounded-sm p-4">
                  <p className="font-display text-lg text-[var(--maroon)]">{w.name}</p>
                  <p className="text-sm text-[var(--maroon-soft)] mt-1">{w.message}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
