"use client";

import { useEffect, useState } from "react";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function getTimeLeft(now: Date): TimeLeft {
  let christmas = new Date(now.getFullYear(), 11, 25);
  // Si ya pasó la Navidad de este año, contamos hasta la del próximo
  if (now >= new Date(now.getFullYear(), 11, 26)) {
    christmas = new Date(now.getFullYear() + 1, 11, 25);
  }
  const diff = Math.max(0, christmas.getTime() - now.getTime());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

export default function Countdown() {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const tick = () => setTime(getTimeLeft(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units: [keyof TimeLeft, string][] = [
    ["days", "Días"],
    ["hours", "Horas"],
    ["minutes", "Minutos"],
    ["seconds", "Segundos"],
  ];

  const isToday = time && Object.values(time).every((v) => v === 0);

  if (isToday) {
    return <p className="font-display text-4xl text-gold">¡Hoy es Navidad! 🎅</p>;
  }

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4">
      {units.map(([key, label]) => (
        <div
          key={key}
          className="rounded-2xl border border-white/15 bg-white/10 px-2 py-4 text-center backdrop-blur sm:px-6"
        >
          <span className="block text-3xl font-bold tabular-nums text-snow sm:text-5xl">
            {time ? String(time[key]).padStart(2, "0") : "--"}
          </span>
          <span className="text-xs uppercase tracking-wider text-snow/70 sm:text-sm">{label}</span>
        </div>
      ))}
    </div>
  );
}
