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

// 4 zonas clickeables sobre la sembradora. Coords en % del SVG (viewBox 640x360)
// para que el overlay HTML y los halos SVG escalen juntos.
// Las posiciones funcionan para ambos dibujos (tiro de punta y air drill).
export const ZONAS = [
  {
    id: "tolva",
    label: "Tolva",
    hint: "Carga de producto",
    x: 38,
    y: 32,
    poly: "16,16 60,16 60,50 16,50",
    tooltipPlacement: "bottom",
  },
  {
    id: "monitoreo",
    label: "Monitoreo",
    hint: "Electrónica y alertas",
    x: 73,
    y: 22,
    poly: "62,10 88,10 88,36 62,36",
    tooltipPlacement: "bottom",
  },
  {
    id: "mangueras",
    label: "Mangueras",
    hint: "Semilla / fertilizante",
    x: 36,
    y: 62,
    poly: "14,52 56,52 56,72 14,72",
    tooltipPlacement: "top",
  },
  {
    id: "cuerpos",
    label: "Cuerpos de siembra",
    hint: "Apertura de surco",
    x: 52,
    y: 88,
    poly: "28,80 76,80 76,98 28,98",
    tooltipPlacement: "top",
  },
];

/* ---------- dibujos de la máquina ---------- */

function AirDrillBody() {
  return (
    <g>
      {/* lanza */}
      <path d="M50 230 L150 215" stroke="url(#frame2)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="50" cy="230" r="6" fill="#0d1f14" />

      {/* tolva / tanque presurizado */}
      <g transform="translate(150 50)">
        <rect x="0" y="40" width="220" height="150" rx="20" fill="url(#tank2)" />
        <rect x="70" y="22" width="80" height="22" rx="10" fill="#1a3525" />
        <rect x="92" y="6" width="36" height="22" rx="6" fill="#2f6f3f" />
        <rect x="180" y="60" width="14" height="60" rx="3" fill="#b8f04a" opacity="0.85" />
        {Array.from({ length: 6 }).map((_, i) => (
          <circle key={i} cx={20 + i * 36} cy={50} r="2.5" fill="#b8f04a" opacity="0.5" />
        ))}
      </g>

      {/* mangueras (distribución neumática) */}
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

      {/* ruedas */}
      <Wheel cx={180} cy={280} />
      <Wheel cx={500} cy={280} />
    </g>
  );
}

function TiroDePuntaBody() {
  return (
    <g>
      {/* lanza de tiro frontal */}
      <path d="M40 250 L150 232" stroke="url(#frame2)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="40" cy="250" r="6" fill="#0d1f14" />

      {/* tolvas de semilla (cajones sobre la barra) */}
      {Array.from({ length: 4 }).map((_, i) => {
        const x = 168 + i * 76;
        return (
          <g key={i} transform={`translate(${x} 70)`}>
            {/* cajón troncocónico */}
            <path d="M0 24 L52 24 L44 96 L8 96 Z" fill="url(#tank2)" />
            <rect x="-2" y="14" width="56" height="14" rx="4" fill="#1a3525" />
            <rect x="14" y="2" width="24" height="14" rx="4" fill="#2f6f3f" />
            <line x1="40" y1="34" x2="40" y2="86" stroke="#b8f04a" strokeWidth="3" opacity="0.7" />
          </g>
        );
      })}

      {/* mangueras de bajada semilla/fertilizante */}
      <g stroke="#143a1f" strokeWidth="3" fill="none" opacity="0.8">
        {Array.from({ length: 6 }).map((_, i) => {
          const x = 196 + i * 56;
          return <path key={i} d={`M ${x} 168 C ${x - 6} 200, ${x + 6} 220, ${x} 244`} />;
        })}
      </g>

      {/* barra porta-herramientas */}
      <rect x="120" y="232" width="430" height="16" rx="4" fill="url(#frame2)" />

      {/* cuerpos de siembra (doble disco) */}
      {Array.from({ length: 6 }).map((_, i) => {
        const x = 168 + i * 56;
        return (
          <g key={i} transform={`translate(${x} 248)`}>
            <rect x="-4" y="0" width="8" height="20" fill="#1a3525" />
            <circle cx="-6" cy="34" r="13" fill="#0d1f14" />
            <circle cx="6" cy="34" r="13" fill="#0d1f14" />
            <circle cx="-6" cy="34" r="5" fill="#2f6f3f" />
            <circle cx="6" cy="34" r="5" fill="#2f6f3f" />
          </g>
        );
      })}

      {/* ruedas */}
      <Wheel cx={150} cy={282} />
      <Wheel cx={520} cy={282} />
    </g>
  );
}

function Wheel({ cx, cy }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r="38" fill="url(#wheel2)" />
      <circle r="24" fill="#0d1f14" stroke="#2f6f3f" strokeWidth="3" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1="0" y1="-22" x2="0" y2="22" stroke="#2f6f3f" strokeWidth="2" transform={`rotate(${i * 22.5})`} />
      ))}
    </g>
  );
}

function MonitorBox() {
  return (
    <g transform="translate(420 60)">
      <rect x="0" y="0" width="60" height="44" rx="6" fill="#143a1f" stroke="#2f6f3f" strokeWidth="2" />
      <rect x="6" y="6" width="48" height="22" rx="3" fill="#0d1f14" />
      <rect x="8" y="8" width="44" height="4" rx="1" fill="#b8f04a" opacity="0.7" />
      <rect x="8" y="14" width="30" height="3" rx="1" fill="#b8f04a" opacity="0.4" />
      <rect x="8" y="19" width="22" height="3" rx="1" fill="#b8f04a" opacity="0.4" />
      <circle cx="10" cy="36" r="2" fill="#b8f04a" />
      <circle cx="18" cy="36" r="2" fill="#d8ff7a" opacity="0.6" />
      <circle cx="26" cy="36" r="2" fill="#2f6f3f" />
      <line x1="55" y1="0" x2="62" y2="-12" stroke="#2f6f3f" strokeWidth="1.5" />
      <circle cx="62" cy="-12" r="2" fill="#b8f04a" />
    </g>
  );
}

export default function SembradoraInteractiva({
  tipo = "air-drill",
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

        {/* cuerpo de la máquina según el tipo elegido en el paso 1 */}
        {tipo === "tiro-de-punta" ? <TiroDePuntaBody /> : <AirDrillBody />}

        {/* monitor / electrónica (común a ambas) */}
        <MonitorBox />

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
