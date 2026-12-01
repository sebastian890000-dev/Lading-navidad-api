const LINKS = [
  { href: "#cuenta", label: "Cuenta regresiva" },
  { href: "#recorrido", label: "Recorrido 3D" },
  { href: "#tradiciones", label: "Tradiciones" },
  { href: "#recetas", label: "Recetas" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-pine/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#" className="font-display text-2xl font-bold text-snow">
          🎄 Feliz Navidad
        </a>
        <ul className="hidden gap-6 text-sm text-snow/80 sm:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-gold">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
