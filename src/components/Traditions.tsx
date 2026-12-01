const TRADITIONS = [
  {
    icon: "🎄",
    title: "Armar el árbol",
    text: "Decorar el pino con luces, bolas y la estrella en la punta para dar inicio a la temporada.",
  },
  {
    icon: "🕯️",
    title: "Novena de aguinaldos",
    text: "Nueve días de oraciones, villancicos y buñuelos reunidos con familia y vecinos.",
  },
  {
    icon: "🎁",
    title: "Intercambiar regalos",
    text: "El amigo secreto y los regalos bajo el árbol que se abren a la medianoche.",
  },
  {
    icon: "🍽️",
    title: "La cena de Nochebuena",
    text: "Una mesa llena de platos especiales para compartir el 24 de diciembre.",
  },
];

export default function Traditions() {
  return (
    <section id="tradiciones" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center font-display text-4xl font-bold text-snow sm:text-5xl">
        Tradiciones navideñas
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TRADITIONS.map((t) => (
          <article
            key={t.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-gold/40"
          >
            <span className="text-4xl">{t.icon}</span>
            <h3 className="mt-4 text-xl font-semibold text-snow">{t.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-snow/70">{t.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
