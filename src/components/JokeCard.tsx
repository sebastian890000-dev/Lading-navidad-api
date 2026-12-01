"use client";

import { useCallback, useEffect, useState } from "react";
import { getJoke, type TranslatedJoke } from "@/services/jokes";

export default function JokeCard() {
  const [joke, setJoke] = useState<TranslatedJoke | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [inEnglish, setInEnglish] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadJoke = useCallback(async () => {
    setLoading(true);
    setError(false);
    setShowAnswer(false);
    setInEnglish(false);
    try {
      setJoke(await getJoke());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial desde la API
    loadJoke();
  }, [loadJoke]);

  // Si no hay traducción, siempre mostramos el original
  const current = joke && (inEnglish || !joke.es ? joke.original : joke.es);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur">
      <span className="text-5xl" aria-hidden>
        🎅
      </span>

      <div className="min-h-28 w-full" aria-live="polite">
        {loading ? (
          <div className="mx-auto flex flex-col items-center gap-3">
            <div className="h-6 w-3/4 animate-pulse rounded-full bg-white/10" />
            <div className="h-6 w-1/2 animate-pulse rounded-full bg-white/10" />
          </div>
        ) : error || !current ? (
          <p className="text-snow/70">No pudimos traer un chiste ahora. Intenta otra vez. ❄️</p>
        ) : (
          <div lang={current === joke?.original ? "en" : "es"}>
            <p className="text-xl font-semibold text-snow sm:text-2xl">{current.question}</p>
            {showAnswer ? (
              <p className="mt-4 font-display text-3xl font-bold text-gold">{current.answer}</p>
            ) : (
              <button
                type="button"
                onClick={() => setShowAnswer(true)}
                className="mt-4 rounded-full border border-gold/50 px-5 py-2 text-sm font-semibold text-gold transition hover:bg-gold/10"
              >
                Ver respuesta 🎁
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={loadJoke}
          disabled={loading}
          className="rounded-full bg-berry px-8 py-3 font-semibold text-white shadow-lg shadow-berry/30 transition hover:scale-105 hover:bg-berry/90 disabled:opacity-60 disabled:hover:scale-100"
        >
          {loading ? "Cargando..." : "Otro chiste 😂"}
        </button>
        {!loading && joke?.es && (
          <button
            type="button"
            onClick={() => setInEnglish((v) => !v)}
            className="rounded-full px-4 py-3 text-sm text-snow/70 underline underline-offset-4 transition hover:text-snow"
          >
            {inEnglish ? "Ver en español" : "Ver original en inglés"}
          </button>
        )}
      </div>
    </div>
  );
}
