"use client";

import { useRef, useState } from "react";
import Envelope from "@/components/Envelope";
import BrandBadge from "@/components/BrandBadge";
import MusicToggle from "@/components/MusicToggle";
import SaveTheDate from "@/components/SaveTheDate";
import DateHighlight from "@/components/DateHighlight";
import Countdown from "@/components/Countdown";
import VenueInfo from "@/components/VenueInfo";
import Schedule from "@/components/Schedule";
import Guestbook from "@/components/Guestbook";
import GiftBox from "@/components/GiftBox";
import Footer from "@/components/Footer";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  function playMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    audio.play().catch(() => {});
  }

  function toggleMute() {
    setMuted((m) => {
      const next = !m;
      if (audioRef.current) audioRef.current.muted = next;
      return next;
    });
  }

  return (
    <div className="flex-1 flex flex-col">
      <audio ref={audioRef} src="/song.mp3" loop preload="auto" />

      {!opened && <Envelope onOpen={() => setOpened(true)} onPlayMusic={playMusic} />}

      {opened && (
        <>
          <BrandBadge />
          <MusicToggle muted={muted} onToggle={toggleMute} />
          <main className="flex-1">
            <SaveTheDate />
            <DateHighlight />
            <Countdown />
            <VenueInfo />
            <Schedule />
            <Guestbook />
            <GiftBox />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
