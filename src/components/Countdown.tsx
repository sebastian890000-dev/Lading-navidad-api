// Cuenta regresiva en vivo de christmascountdown.live.
// Su API pide no consultar /api/timeleft cada segundo y recomienda incrustar
// la página /fullscreen con un iframe para tener el contador en vivo.
const COUNTDOWN_URL = "https://christmascountdown.live/fullscreen";

export default function Countdown() {
  return (
    <div className="w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-black/40">
      <iframe
        src={COUNTDOWN_URL}
        title="Cuenta regresiva para Navidad"
        className="block aspect-video w-full"
      />
    </div>
  );
}
