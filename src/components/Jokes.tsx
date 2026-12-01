import JokeCard from "./JokeCard";

export default function Jokes() {
  return (
    <section id="chistes" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center font-display text-4xl font-bold text-snow sm:text-5xl">
        Chistes navideños
      </h2>
      <p className="mx-auto mt-3 mb-10 max-w-xl text-center text-snow/70">
        Chistes traídos de la API gratuita de{" "}
        <a
          href="https://christmascountdown.live/api"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold underline underline-offset-4"
        >
          Christmas Countdown
        </a>{" "}
        y traducidos al español con MyMemory.
      </p>
      <JokeCard />
    </section>
  );
}
