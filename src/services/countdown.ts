import { cacheLife } from "next/cache";

// API gratis de Christmas Countdown: https://christmascountdown.live/api
// Límite: 2 peticiones cada 10 segundos por IP, y piden NO consultar /timeleft cada segundo.
// Por eso el servidor la consulta, guarda en caché el momento exacto de Navidad
// y el contador avanza solo en el navegador.
const API = "https://christmascountdown.live/api";

export type ChristmasInfo = {
  /** Momento de la Navidad en milisegundos (epoch) para la zona horaria pedida */
  christmasAt: number;
  /** Día de la semana en que cae, en español */
  weekday: string;
};

const WEEKDAYS_ES: Record<string, string> = {
  Monday: "lunes",
  Tuesday: "martes",
  Wednesday: "miércoles",
  Thursday: "jueves",
  Friday: "viernes",
  Saturday: "sábado",
  Sunday: "domingo",
};

async function apiGet<T>(path: string, timezone: string): Promise<T> {
  const res = await fetch(`${API}${path}?timezone=${encodeURIComponent(timezone)}`);
  if (!res.ok) throw new Error(`Christmas Countdown respondió ${res.status}`);
  return res.json();
}

export async function getChristmasInfo(timezone: string): Promise<ChristmasInfo> {
  "use cache";
  cacheLife("hours");

  const left = await apiGet<{ days: number; hours: number; minutes: number; seconds: number }>(
    "/timeleft/total",
    timezone,
  );
  const weekday = await apiGet<string>("/weekday", timezone);

  const ms = (((left.days * 24 + left.hours) * 60 + left.minutes) * 60 + left.seconds) * 1000;
  return {
    // Redondeamos al minuto para que el valor no cambie entre peticiones
    christmasAt: Math.round((Date.now() + ms) / 60_000) * 60_000,
    weekday: WEEKDAYS_ES[weekday] ?? weekday,
  };
}
