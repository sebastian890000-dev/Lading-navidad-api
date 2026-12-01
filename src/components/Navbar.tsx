export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-pine/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#" className="font-display text-2xl font-bold text-snow">
          🎄 Feliz Navidad
        </a>
        <a href="#cuenta" className="text-sm text-snow/80 transition hover:text-gold">
          Cuenta regresiva
        </a>
      </nav>
    </header>
  );
}
