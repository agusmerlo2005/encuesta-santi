import { m } from "framer-motion";
import { REGIONS } from "../data/regions";

// Paths aproximados de las 5 regiones — juntos arman la silueta de Argentina.
const REGION_PATHS = {
  noa: "M95,30 L150,42 L150,200 L60,172 L64,118 L78,60 Z",
  nea: "M150,42 L176,55 L235,90 L246,122 L212,143 L205,178 L150,200 Z",
  centro:
    "M122,188 L150,200 L205,178 L235,215 L245,252 L225,286 L160,292 L118,290 Z",
  cuyo: "M60,172 L122,188 L118,290 L72,288 L58,232 Z",
  patagonia:
    "M72,288 L118,290 L160,292 L225,286 L205,306 L200,336 L188,372 L172,408 L150,440 L132,458 L118,430 L102,382 L90,335 L80,300 Z",
};

// Cada región conserva su color propio (como en la infografía de referencia).
const REGION_COLORS = {
  centro: { base: "#8aa86a", active: "#5f8a45", pin: "#2f6f3f" },
  noa: { base: "#bcbf86", active: "#9aa055", pin: "#6f7d3a" },
  nea: { base: "#c7d6a3", active: "#9cc06a", pin: "#5a8f4a" },
  cuyo: { base: "#d8c79a", active: "#c2a868", pin: "#9a7b3f" },
  patagonia: { base: "#9aabbb", active: "#6f879b", pin: "#46586b" },
};

// Posición del pin (la etiqueta va debajo).
const PIN_POS = {
  centro: { x: 168, y: 232 },
  noa: { x: 104, y: 96 },
  nea: { x: 188, y: 110 },
  cuyo: { x: 90, y: 232 },
  patagonia: { x: 122, y: 358 },
};

// Etiqueta (algunas en dos líneas).
const LABELS = {
  centro: ["REGIÓN", "CENTRO"],
  noa: ["NOA"],
  nea: ["NEA"],
  cuyo: ["CUYO"],
  patagonia: ["PATAGONIA"],
};

function Pin({ x, y, color, active }) {
  return (
    <g transform={`translate(${x} ${y})`} className="pointer-events-none">
      <path
        d="M0,0 C-6.5,-15 -7,-23 0,-23 C7,-23 6.5,-15 0,0 Z"
        fill={color}
        style={{ filter: active ? "drop-shadow(0 2px 4px rgba(0,0,0,0.35))" : "none" }}
      />
      <circle cx="0" cy="-15.5" r="3.4" fill="#fff" />
    </g>
  );
}

export default function ArgentinaMap({ activeRegionId, onSelect }) {
  return (
    <svg
      viewBox="40 10 220 480"
      className="w-full h-full max-h-[440px] mx-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Tierra del Fuego suelta */}
      <path
        d="M138,458 L154,462 L160,472 L146,476 L132,468 Z"
        fill={REGION_COLORS.patagonia.base}
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="1.2"
        opacity={activeRegionId === "patagonia" ? 1 : 0.85}
      />

      {REGIONS.map((r) => {
        const isActive = activeRegionId === r.id;
        const c = REGION_COLORS[r.id];
        return (
          <g key={r.id} style={{ cursor: "pointer" }} onClick={() => onSelect(r)}>
            <m.path
              d={REGION_PATHS[r.id]}
              initial={false}
              animate={{
                fill: isActive ? c.active : c.base,
                opacity: !activeRegionId || isActive ? 1 : 0.6,
              }}
              whileHover={{ fill: c.active, opacity: 1 }}
              transition={{ duration: 0.22 }}
              stroke="#fff"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </g>
        );
      })}

      {/* Pins + etiquetas (encima de todas las regiones) */}
      {REGIONS.map((r) => {
        const isActive = activeRegionId === r.id;
        const c = REGION_COLORS[r.id];
        const p = PIN_POS[r.id];
        const lines = LABELS[r.id];
        return (
          <g
            key={`${r.id}-label`}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect(r)}
          >
            <Pin x={p.x} y={p.y} color={c.pin} active={isActive} />
            <text
              x={p.x}
              y={p.y + 14}
              textAnchor="middle"
              className="pointer-events-none select-none"
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 0.4,
                fill: "rgba(13,31,20,0.82)",
              }}
            >
              {lines.map((ln, i) => (
                <tspan key={ln} x={p.x} dy={i === 0 ? 0 : 12}>
                  {ln}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
