import Countdown from "./Countdown";

export default function Hero() {
  return (
    <section
      id="cuenta"
      className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 px-4 py-20 text-center sm:py-28"
    >
      <span className="rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-sm text-gold">
        ✨ La época más bonita del año
      </span>
      <h1 className="font-display text-5xl font-bold leading-tight text-snow sm:text-7xl">
        ¡Ya casi llega la <span className="text-berry">Navidad</span>!
      </h1>
      <p className="max-w-xl text-lg text-snow/80">
        Luces, villancicos, regalos y comida rica con la familia. Mira cuánto falta y
        encuentra recetas para preparar en Nochebuena.
      </p>
      <Countdown />
      <a
        href="#recetas"
        className="rounded-full bg-berry px-8 py-3 font-semibold text-white shadow-lg shadow-berry/30 transition hover:scale-105 hover:bg-berry/90"
      >
        Ver recetas navideñas 🍪
      </a>
    </section>
  );
}
