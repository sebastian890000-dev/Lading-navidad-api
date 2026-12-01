export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-snow/60">
      <p>Hecho con Next.js y mucho espíritu navideño 🎅</p>
      <p className="mt-1">
        Cuenta regresiva:{" "}
        <a
          href="https://christmascountdown.live"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-gold"
        >
          christmascountdown.live
        </a>
      </p>
      <p className="mt-1">Música: &quot;Foquitos de Navidad (Remix)&quot; - DJ Alan Mendoza</p>
    </footer>
  );
}
