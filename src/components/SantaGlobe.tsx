"use client";

import { useEffect, useRef, useState } from "react";
import type { GlobeInstance } from "globe.gl";
import { RUTA_PAPA_NOEL as RUTA, type Parada } from "@/data/ruta-papa-noel";

const MS_POR_TRAMO = 2600; // tiempo de vuelo entre dos ciudades
const REGALOS_POR_CIUDAD = 12_000_000;

type Punto = { lat: number; lng: number };
type Tramo = { startLat: number; startLng: number; endLat: number; endLng: number; actual: boolean };

const rad = (g: number) => (g * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Punto intermedio sobre la esfera (interpolación por el círculo máximo) */
function interpolar(a: Punto, b: Punto, t: number): Punto {
  const toVec = (p: Punto) => [
    Math.cos(rad(p.lat)) * Math.cos(rad(p.lng)),
    Math.cos(rad(p.lat)) * Math.sin(rad(p.lng)),
    Math.sin(rad(p.lat)),
  ];
  const va = toVec(a);
  const vb = toVec(b);
  const dot = Math.min(1, Math.max(-1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  const omega = Math.acos(dot);
  if (omega < 1e-6) return a;
  const sa = Math.sin((1 - t) * omega) / Math.sin(omega);
  const sb = Math.sin(t * omega) / Math.sin(omega);
  const [x, y, z] = [0, 1, 2].map((i) => sa * va[i] + sb * vb[i]);
  return { lat: deg(Math.atan2(z, Math.hypot(x, y))), lng: deg(Math.atan2(y, x)) };
}

function crearTrineo() {
  const el = document.createElement("div");
  el.textContent = "🎅🛷";
  el.style.cssText =
    "font-size:36px;transform:translate(-50%,-50%);filter:drop-shadow(0 0 8px rgba(242,193,78,.9));pointer-events:none;";
  return el;
}

export default function SantaGlobe() {
  const contenedorRef = useRef<HTMLDivElement>(null);
  const globoRef = useRef<GlobeInstance | null>(null);
  const [parada, setParada] = useState(0); // índice de la última ciudad visitada
  const [jugando, setJugando] = useState(true);
  const [seguir, setSeguir] = useState(true);
  const [listo, setListo] = useState(false);

  // Estado de la animación que no necesita re-render
  const anim = useRef({ tramo: 0, inicio: 0, pausadoEn: 0 });
  const santa = useRef<Punto & { el?: HTMLElement }>({ lat: RUTA[0].lat, lng: RUTA[0].lng });
  const jugandoRef = useRef(jugando);
  const seguirRef = useRef(seguir);
  useEffect(() => {
    jugandoRef.current = jugando;
    seguirRef.current = seguir;
  }, [jugando, seguir]);

  // Crear el globo (three.js) una sola vez
  useEffect(() => {
    const contenedor = contenedorRef.current;
    if (!contenedor) return;
    let cancelado = false;
    let observer: ResizeObserver | undefined;

    import("globe.gl").then(({ default: Globe }) => {
      if (cancelado) return;
      santa.current.el = crearTrineo();

      const globo = new Globe(contenedor, { animateIn: true })
        .globeImageUrl("/globo/earth-night.jpg")
        .bumpImageUrl("/globo/earth-topology.png")
        .backgroundImageUrl("/globo/night-sky.png")
        .atmosphereColor("#f2c14e")
        .atmosphereAltitude(0.2)
        // Ciudades
        .labelsData(RUTA.slice(1, -1))
        .labelLat((d) => (d as Parada).lat)
        .labelLng((d) => (d as Parada).lng)
        .labelText((d) => (d as Parada).ciudad)
        .labelSize(0.9)
        .labelDotRadius(0.35)
        .labelColor(() => "rgba(253,248,239,0.85)")
        .labelResolution(2)
        // Recorrido
        .arcColor((d: object) => ((d as Tramo).actual ? ["#f2c14e", "#c8102e"] : "rgba(242,193,78,0.55)"))
        .arcStroke((d) => ((d as Tramo).actual ? 0.9 : 0.45))
        .arcDashLength((d) => ((d as Tramo).actual ? 0.4 : 1))
        .arcDashGap((d) => ((d as Tramo).actual ? 0.2 : 0))
        .arcDashAnimateTime((d) => ((d as Tramo).actual ? 1200 : 0))
        .arcAltitudeAutoScale(0.35)
        // Brillo al entregar regalos
        .ringColor(() => (t: number) => `rgba(242,193,78,${1 - t})`)
        .ringMaxRadius(4)
        .ringPropagationSpeed(3)
        .ringRepeatPeriod(700)
        // Papá Noel
        .htmlElementsData([santa.current])
        .htmlLat((d) => (d as Punto).lat)
        .htmlLng((d) => (d as Punto).lng)
        .htmlAltitude(0.06)
        .htmlElement((d) => (d as { el: HTMLElement }).el);

      globo.controls().enableZoom = false;
      globo.pointOfView({ lat: 50, lng: 0, altitude: 2.4 });

      const ajustar = () => globo.width(contenedor.clientWidth).height(contenedor.clientHeight);
      ajustar();
      observer = new ResizeObserver(ajustar);
      observer.observe(contenedor);

      globoRef.current = globo;
      anim.current.inicio = performance.now();
      setListo(true);
    });

    return () => {
      cancelado = true;
      observer?.disconnect();
      globoRef.current?._destructor();
      globoRef.current = null;
      contenedor.innerHTML = "";
    };
  }, []);

  // Bucle de animación: mueve a Papá Noel de ciudad en ciudad
  useEffect(() => {
    if (!listo) return;
    let raf = 0;
    let ultimoFrame = 0;

    const dibujarTramos = (tramo: number) => {
      const tramos: Tramo[] = [];
      for (let i = 0; i < tramo && i < RUTA.length - 1; i++) {
        tramos.push({
          startLat: RUTA[i].lat,
          startLng: RUTA[i].lng,
          endLat: RUTA[i + 1].lat,
          endLng: RUTA[i + 1].lng,
          actual: false,
        });
      }
      if (tramo < RUTA.length - 1) {
        tramos.push({
          startLat: RUTA[tramo].lat,
          startLng: RUTA[tramo].lng,
          endLat: RUTA[tramo + 1].lat,
          endLng: RUTA[tramo + 1].lng,
          actual: true,
        });
      }
      globoRef.current?.arcsData(tramos);
    };

    dibujarTramos(anim.current.tramo);

    const frame = (ahora: number) => {
      raf = requestAnimationFrame(frame);
      const globo = globoRef.current;
      if (!globo || !jugandoRef.current) return;
      if (ahora - ultimoFrame < 33) return; // ~30 fps es suficiente
      ultimoFrame = ahora;

      const a = anim.current;
      let t = (ahora - a.inicio) / MS_POR_TRAMO;

      if (t >= 1) {
        // Llegó a la siguiente ciudad
        const llegada = RUTA[a.tramo + 1];
        a.tramo += 1;
        a.inicio = ahora;
        t = 0;
        setParada(a.tramo);
        globo.ringsData([{ lat: llegada.lat, lng: llegada.lng }]);
        if (a.tramo >= RUTA.length - 1) {
          // Vuelta terminada: empieza otra vez
          a.tramo = 0;
          setParada(0);
          globo.ringsData([]);
        }
        dibujarTramos(a.tramo);
      }

      const pos = interpolar(RUTA[a.tramo], RUTA[a.tramo + 1], t);
      santa.current.lat = pos.lat;
      santa.current.lng = pos.lng;
      globo.htmlElementsData([santa.current]);

      if (seguirRef.current) {
        globo.pointOfView({ lat: Math.min(pos.lat, 70), lng: pos.lng, altitude: 1.7 });
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [listo]);

  const alternarPausa = () => {
    const a = anim.current;
    if (jugando) {
      a.pausadoEn = performance.now();
    } else {
      a.inicio += performance.now() - a.pausadoEn; // continuar donde quedó
    }
    setJugando(!jugando);
  };

  const reiniciar = () => {
    anim.current = { tramo: 0, inicio: performance.now(), pausadoEn: performance.now() };
    setParada(0);
    globoRef.current?.ringsData([]).arcsData([]);
    setJugando(true);
  };

  const actual = RUTA[parada];
  const siguiente = RUTA[parada + 1];
  const regalos = parada * REGALOS_POR_CIUDAD;

  return (
    <section id="recorrido" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center font-display text-4xl font-bold text-snow sm:text-5xl">
        El recorrido de Papá Noel
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-snow/70">
        Sigue el trineo por el mundo en 3D. Arrastra el globo para girarlo.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="relative h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-black sm:h-[560px]">
          {/* three.js dibuja aquí; React no toca su contenido */}
          <div
            ref={contenedorRef}
            className="absolute inset-0"
            aria-label="Globo terráqueo 3D con el recorrido de Papá Noel"
            role="img"
          />
          {!listo && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-snow/60">
              Cargando el mundo... 🌍
            </div>
          )}
        </div>

        <aside className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-snow/60">Última parada</p>
            <p className="mt-1 text-2xl font-bold text-snow">{actual.ciudad}</p>
            <p className="text-sm text-snow/70">{actual.pais}</p>
          </div>
          {siguiente && (
            <div>
              <p className="text-xs uppercase tracking-wider text-snow/60">Volando hacia</p>
              <p className="mt-1 text-lg font-semibold text-gold">
                {siguiente.ciudad}, {siguiente.pais}
              </p>
            </div>
          )}
          <div>
            <p className="text-xs uppercase tracking-wider text-snow/60">Regalos entregados</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-snow">
              {regalos.toLocaleString("es")} 🎁
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-snow/60">Paradas</p>
            <p className="mt-1 text-lg text-snow">
              {Math.min(parada, RUTA.length - 2)} de {RUTA.length - 2} ciudades
            </p>
          </div>

          <div className="mt-auto flex flex-col gap-2">
            <button
              type="button"
              onClick={alternarPausa}
              className="rounded-full bg-berry px-5 py-2.5 font-semibold text-white transition hover:bg-berry/90"
            >
              {jugando ? "⏸ Pausar viaje" : "▶ Continuar viaje"}
            </button>
            <button
              type="button"
              onClick={reiniciar}
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-snow transition hover:border-gold hover:text-gold"
            >
              ↺ Empezar desde el Polo Norte
            </button>
            <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 text-sm text-snow/80">
              <input
                type="checkbox"
                checked={seguir}
                onChange={(e) => setSeguir(e.target.checked)}
                className="accent-berry"
              />
              Seguir a Papá Noel con la cámara
            </label>
          </div>
        </aside>
      </div>
    </section>
  );
}
