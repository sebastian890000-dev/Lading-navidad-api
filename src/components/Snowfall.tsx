// Copos de nieve decorativos, solo con CSS (sin JavaScript en el cliente).
const FLAKES = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 4 + ((i * 7) % 6),
  duration: 8 + ((i * 13) % 10),
  delay: -((i * 11) % 18),
  opacity: 0.4 + ((i * 3) % 6) / 10,
}));

export default function Snowfall() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
