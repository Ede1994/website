"use client";

import { useEffect, useState } from "react";

export default function LocalClock({ timezone, city }: { timezone: string; city: string }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(`${fmt.format(new Date())} · ${city}`);
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, [timezone, city]);

  return <span className="meta-chip">{time}</span>;
}
