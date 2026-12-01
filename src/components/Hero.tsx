import Countdown from "./Countdown";
import MusicPlayer from "./MusicPlayer";

export default function Hero() {
  return (
    <section
      id="cuenta"
      className="relative mx-auto flex w-full max-w-4xl flex-col items-center gap-8 px-4 py-16 text-center sm:py-24"
    >
      <span className="rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-sm text-gold">
        ✨ La época más bonita del año
      </span>
      <h1 className="font-display text-5xl font-bold leading-tight text-snow sm:text-7xl">
        ¡Ya casi llega la <span className="text-berry">Navidad</span>!
      </h1>
      <Countdown />
      <div className="flex flex-wrap items-center justify-center gap-3">
        <MusicPlayer />
        <a
          href="#recetas"
          className="rounded-full border border-white/20 px-6 py-3 font-semibold text-snow transition hover:border-gold hover:text-gold"
        >
          Ver recetas navideñas 🍪
        </a>
      </div>
    </section>
  );
}
