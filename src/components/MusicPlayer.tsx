"use client";

import { useRef, useState } from "react";

// "Foquitos de Navidad (Remix)" - DJ Alan Mendoza, servido desde /public/musica
const SONG_URL = "/musica/foquitos-de-navidad.mp3";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  // Los navegadores no dejan reproducir audio solo, así que el usuario lo activa con un clic
  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        audio.volume = 0.5;
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={SONG_URL}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        className="flex items-center gap-3 rounded-full bg-berry px-6 py-3 font-semibold text-white shadow-lg shadow-berry/30 transition hover:scale-105 hover:bg-berry/90"
      >
        <span aria-hidden className={playing ? "animate-bounce" : ""}>
          {playing ? "🔔" : "🎵"}
        </span>
        {playing ? "Pausar música" : "Poner música navideña"}
      </button>
    </>
  );
}
