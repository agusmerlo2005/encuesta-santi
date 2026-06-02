import { m } from "framer-motion";

const VBW = 640;
const VBH = 360;

// Convierte "x1,y1 x2,y2" (porcentaje del viewBox) a coords absolutas SVG.
function polyToSvg(poly) {
  return poly
    .split(/\s+/)
    .map((pair) => {
      const [x, y] = pair.split(",").map(Number);
      return `${(x * VBW) / 100},${(y * VBH) / 100}`;
    })
    .join(" ");
}

// Zonas clickeables sobre la sembradora. Coords expresadas como % del SVG
// (viewBox 640x360) para que tanto el overlay HTML como los halos SVG escalen.
// `tooltipPlacement`: "top" cuando el hotspot está abajo y el tooltip se saldría.
// Distribución: 2 arriba (tolva izq, monitor der), 1 medio (dosificador der),
// 1 abajo izq (mangueras), 2 abajo (cuerpos centro-der, tren-trasero der).
// Separación mínima ≥ 22% para que en mobile los círculos no se toquen.
export const ZONAS = [
  {
    id: "tolva",
    label: "Tolva / tanque",
    hint: "Carga de fertilizante",
    x: 28,
    y: 38,
    poly: "10,12 48,12 48,52 10,52",
    tooltipPlacement: "bottom",
  },
  {
    id: "monitor",
    label: "Monitor / sensores",
    hint: "Electrónica y alertas",
    x: 75,
    y: 22,
    poly: "62,10 88,10 88,36 62,36",
    tooltipPlacement: "bottom",
  },
  {
    id: "dosificador",
    label: "Dosificador",
    hint: "Control de caudal",
    x: 60,
    y: 55,
    poly: "52,46 70,46 70,62 52,62",
    tooltipPlacement: "bottom",
  },
  {
    id: "mangueras",
    label: "Mangueras",
    hint: "Distribución neumática",
    x: 28,
    y: 74,
    poly: "10,62 48,62 48,82 10,82",
    tooltipPlacement: "top",
  },
  {
    id: "cuerpos",
    label: "Cuerpos / surcadores",
    hint: "Apertura de surco",
    x: 50,
    y: 90,
    poly: "28,82 70,82 70,98 28,98",
    tooltipPlacement: "top",
  },
  {
    id: "tren-trasero",
    label: "Tren trasero",
    hint: "Ruedas, eje y trocha",
    x: 82,
    y: 78,
    poly: "72,68 94,68 94,92 72,92",
    tooltipPlacement: "top",
  },
];

export default function SembradoraInteractiva({
  seleccionadas = [],
  onToggle,
  hoverZone,
  onHover,
}) {
  return (
    <div className="relative aspect-[640/360] w-full">
      {/* SVG base */}
      <svg
        viewBox="0 0 640 360"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        <defs>
          <linearGradient id="tank2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#1a3525" />
            <stop offset="1" stopColor="#0d1f14" />
          </linearGradient>
          <linearGradient id="frame2" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#2f6f3f" />
            <stop offset="1" stopColor="#1f4d2c" />
          </linearGradient>
          <radialGradient id="wheel2" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#1a3525" />
            <stop offset="0.6" stopColor="#0d1f14" />
            <stop offset="1" stopColor="#000" />
          </radialGradient>
        </defs>

        <line x1="0" y1="298" x2="640" y2="298" stroke="#0d1f14" strokeOpacity="0.15" strokeDasharray="2 6" />

        {/* lanza */}
        <path d="M50 230 L150 215" stroke="url(#frame2)" strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="230" r="6" fill="#0d1f14" />

        {/* tolva */}
        <g transform="translate(150 50)">
          <rect x="0" y="40" width="220" height="150" rx="20" fill="url(#tank2)" />
          <rect x="70" y="22" width="80" height="22" rx="10" fill="#1a3525" />
          <rect x="92" y="6" width="36" height="22" rx="6" fill="#2f6f3f" />
          <rect x="180" y="60" width="14" height="60" rx="3" fill="#b8f04a" opacity="0.85" />
          {Array.from({ length: 6 }).map((_, i) => (
            <circle key={i} cx={20 + i * 36} cy={50} r="2.5" fill="#b8f04a" opacity="0.5" />
          ))}
        </g>

        {/* monitor / electrónica (caja sobre lanza) */}
        <g transform="translate(420 60)">
          <rect x="0" y="0" width="60" height="44" rx="6" fill="#143a1f" stroke="#2f6f3f" strokeWidth="2" />
          <rect x="6" y="6" width="48" height="22" rx="3" fill="#0d1f14" />
          {/* pantallita */}
          <rect x="8" y="8" width="44" height="4" rx="1" fill="#b8f04a" opacity="0.7" />
          <rect x="8" y="14" width="30" height="3" rx="1" fill="#b8f04a" opacity="0.4" />
          <rect x="8" y="19" width="22" height="3" rx="1" fill="#b8f04a" opacity="0.4" />
          {/* leds */}
          <circle cx="10" cy="36" r="2" fill="#b8f04a" />
          <circle cx="18" cy="36" r="2" fill="#d8ff7a" opacity="0.6" />
          <circle cx="26" cy="36" r="2" fill="#2f6f3f" />
          {/* antena */}
          <line x1="55" y1="0" x2="62" y2="-12" stroke="#2f6f3f" strokeWidth="1.5" />
          <circle cx="62" cy="-12" r="2" fill="#b8f04a" />
        </g>

        {/* mangueras */}
        <g stroke="#143a1f" strokeWidth="3" fill="none" opacity="0.75">
          <path d="M 260 215 C 240 240, 220 245, 200 240" />
          <path d="M 280 215 C 280 240, 270 250, 260 252" />
          <path d="M 300 215 C 310 240, 320 248, 330 250" />
          <path d="M 320 215 C 340 240, 360 250, 380 252" />
          <path d="M 340 215 C 360 240, 380 248, 400 240" />
        </g>

        {/* chasis */}
        <rect x="120" y="225" width="430" height="14" rx="4" fill="url(#frame2)" />

        {/* cuerpos surcadores */}
        {Array.from({ length: 7 }).map((_, i) => {
          const x = 140 + i * 58;
          return (
            <g key={i} transform={`translate(${x} 240)`}>
              <rect x="-3" y="0" width="6" height="22" fill="#1a3525" />
              <circle cx="0" cy="32" r="12" fill="#0d1f14" />
              <circle cx="0" cy="32" r="6" fill="#2f6f3f" />
              <rect x="-10" y="44" width="20" height="6" rx="1" fill="#143a1f" />
            </g>
          );
        })}

        {/* rueda izquierda */}
        <g transform="translate(180 280)">
          <circle r="38" fill="url(#wheel2)" />
          <circle r="24" fill="#0d1f14" stroke="#2f6f3f" strokeWidth="3" />
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1="0" y1="-22" x2="0" y2="22" stroke="#2f6f3f" strokeWidth="2" transform={`rotate(${i * 22.5})`} />
          ))}
        </g>

        {/* rueda derecha (tren trasero) */}
        <g transform="translate(500 280)">
          <circle r="38" fill="url(#wheel2)" />
          <circle r="24" fill="#0d1f14" stroke="#2f6f3f" strokeWidth="3" />
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1="0" y1="-22" x2="0" y2="22" stroke="#2f6f3f" strokeWidth="2" transform={`rotate(${i * 22.5})`} />
          ))}
        </g>

        {/* halos de zonas activas */}
        {ZONAS.map((z) => {
          const active = seleccionadas.includes(z.id);
          const isHover = hoverZone === z.id;
          if (!active && !isHover) return null;
          return (
            <m.polygon
              key={`halo-${z.id}`}
              points={polyToSvg(z.poly)}
              fill={active ? "rgba(184, 240, 74, 0.18)" : "rgba(184, 240, 74, 0.08)"}
              stroke={active ? "#b8f04a" : "#d8ff7a"}
              strokeWidth={active ? 2 : 1.5}
              strokeDasharray={active ? "0" : "5 4"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ pointerEvents: "none" }}
            />
          );
        })}
      </svg>

      {/* Overlay de hotspots clickeables */}
      <div className="absolute inset-0">
        {ZONAS.map((z, i) => {
          const active = seleccionadas.includes(z.id);
          return (
            <m.button
              key={z.id}
              type="button"
              onClick={() => onToggle?.(z.id)}
              onMouseEnter={() => onHover?.(z.id)}
              onMouseLeave={() => onHover?.(null)}
              onFocus={() => onHover?.(z.id)}
              onBlur={() => onHover?.(null)}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.05, type: "spring", stiffness: 300, damping: 18 }}
              whileTap={{ scale: 0.85 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${z.x}%`, top: `${z.y}%` }}
              aria-label={`${z.label}${active ? " (seleccionada)" : ""}`}
              aria-pressed={active}
            >
              <span
                className={`relative grid place-items-center w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full border-2 transition-[transform,background-color,border-color] duration-200 ${
                  active
                    ? "bg-[var(--color-lime)] text-[var(--color-ink)] border-[var(--color-lime)] shadow-[0_8px_24px_-6px_rgba(184,240,74,0.7)]"
                    : "bg-white text-[var(--color-ink)] border-[var(--color-leaf-2)] group-hover:scale-110 anim-pulse-ring"
                }`}
              >
                {active ? (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <span className="text-base sm:text-lg font-black leading-none">+</span>
                )}
              </span>
              {/* tooltip que aparece al hover/focus (arriba o abajo según hotspot) */}
              <span
                className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-1 rounded-md text-[10px] uppercase tracking-[0.16em] font-mono-num pointer-events-none transition-all z-10 ${
                  z.tooltipPlacement === "top" ? "bottom-full mb-2" : "top-full mt-2"
                } ${
                  active
                    ? "bg-[var(--color-ink)] text-[var(--color-lime)] opacity-100"
                    : "bg-[var(--color-ink)] text-[var(--color-cream)] opacity-0 group-hover:opacity-100 group-focus:opacity-100"
                }`}
              >
                {z.label}
              </span>
            </m.button>
          );
        })}
      </div>
    </div>
  );
}
