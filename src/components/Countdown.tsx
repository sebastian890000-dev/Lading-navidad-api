"use client";

import { useEffect, useState } from "react";
import type { ChristmasInfo } from "@/services/countdown";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

const UNITS: [keyof TimeLeft, string, string][] = [
  ["days", "Día", "Días"],
  ["hours", "Hora", "Horas"],
  ["minutes", "Minuto", "Minutos"],
  ["seconds", "Segundo", "Segundos"],
];

function split(ms: number): TimeLeft {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86_400),
    hours: Math.floor(s / 3600) % 24,
    minutes: Math.floor(s / 60) % 60,
    seconds: s % 60,
  };
}

// Si la API no responde, calculamos la Navidad con el reloj del navegador
function localChristmas(): number {
  const now = new Date();
  const year = now >= new Date(now.getFullYear(), 11, 26) ? now.getFullYear() + 1 : now.getFullYear();
  return new Date(year, 11, 25).getTime();
}

export default function Countdown() {
  const [info, setInfo] = useState<ChristmasInfo | null>(null);
  const [time, setTime] = useState<TimeLeft | null>(null);

  // Una sola petición a nuestro servidor, que consulta christmascountdown.live
  useEffect(() => {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    const controller = new AbortController();
    fetch(`/api/navidad?timezone=${encodeURIComponent(timezone)}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(setInfo)
      .catch((err) => {
        if (controller.signal.aborted) return;
        console.warn("Usando el reloj local para la cuenta regresiva:", err);
        setInfo({ christmasAt: localChristmas(), weekday: "" });
      });
    return () => controller.abort();
  }, []);

  // El contador avanza solo cada segundo, sin llamar a la API
  useEffect(() => {
    if (!info) return;
    const tick = () => setTime(split(info.christmasAt - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [info]);

  if (time && Object.values(time).every((v) => v === 0)) {
    return <p className="font-display text-5xl font-bold text-gold">¡Feliz Navidad! 🎅🎄</p>;
  }

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <p className="font-display text-3xl text-snow sm:text-4xl">Solo faltan</p>
      <div className="grid w-full grid-cols-4 gap-2 sm:gap-4">
        {UNITS.map(([key, one, many]) => (
          <div
            key={key}
            className="rounded-2xl border border-white/15 bg-white/10 px-1 py-5 text-center backdrop-blur sm:px-6 sm:py-8"
          >
            <span className="block text-4xl font-bold tabular-nums text-snow sm:text-7xl">
              {time ? String(time[key]).padStart(2, "0") : "--"}
            </span>
            <span className="font-display text-base text-gold sm:text-2xl">
              {time?.[key] === 1 ? one : many}
            </span>
          </div>
        ))}
      </div>
      <p className="font-display text-3xl text-snow sm:text-4xl">¡para Navidad!</p>
      {info?.weekday && (
        <p className="text-snow/70">
          Este año la Navidad cae <strong className="text-snow">{info.weekday}</strong>.
        </p>
      )}
    </div>
  );
}
