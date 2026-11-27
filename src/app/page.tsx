"use client";

import { useState } from "react";
import Envelope from "@/components/Envelope";
import BrandBadge from "@/components/BrandBadge";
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

  return (
    <div className="flex-1 flex flex-col">
      {!opened && <Envelope onOpen={() => setOpened(true)} />}

      {opened && (
        <>
          <BrandBadge />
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
