import { motion } from "framer-motion";
import { REGIONS } from "../data/regions";

// Mapa estilizado de Argentina. Los paths son simplificaciones intencionales
// — la silueta es reconocible pero no busca exactitud geográfica.
// Cada región es un path independiente para poder pintar/hover por separado.

const REGION_PATHS = {
  noa: "M 78 24 L 122 22 L 128 50 L 130 88 L 108 92 L 86 90 L 78 64 Z",
  nea: "M 122 22 L 168 28 L 178 56 L 174 90 L 156 96 L 130 88 L 128 50 Z",
  cuyo: "M 78 90 L 108 92 L 112 142 L 102 178 L 84 184 L 72 150 L 74 110 Z",
  pampa: "M 108 92 L 156 96 L 174 90 L 178 132 L 174 168 L 156 196 L 130 206 L 112 178 L 112 142 Z",
  patagonia:
    "M 84 184 L 112 178 L 130 206 L 156 196 L 152 232 L 140 268 L 124 304 L 110 336 L 96 364 L 90 388 L 78 412 L 70 408 L 66 380 L 62 348 L 60 308 L 64 268 L 70 228 Z",
};

const FILLS = {
  base: "rgba(13,31,20,0.06)",
  stroke: "rgba(13,31,20,0.25)",
  hover: "rgba(47,111,63,0.35)",
  active: "var(--color-leaf)",
};

const LABEL_POS = {
  noa: { x: 100, y: 60 },
  nea: { x: 150, y: 60 },
  cuyo: { x: 90, y: 140 },
  pampa: { x: 145, y: 145 },
  patagonia: { x: 95, y: 300 },
};

export default function ArgentinaMap({ activeRegionId, onSelect }) {
  return (
    <svg
      viewBox="40 0 160 440"
      className="w-full h-full max-h-[420px] mx-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Tierra del Fuego suelta */}
      <motion.path
        d="M 96 418 L 116 422 L 122 432 L 110 436 L 96 432 Z"
        fill={FILLS.base}
        stroke={FILLS.stroke}
        strokeWidth="1"
      />

      {REGIONS.map((r) => {
        const isActive = activeRegionId === r.id;
        return (
          <g key={r.id} style={{ cursor: "pointer" }} onClick={() => onSelect(r)}>
            <motion.path
              d={REGION_PATHS[r.id]}
              initial={false}
              animate={{
                fill: isActive ? FILLS.active : FILLS.base,
                filter: isActive ? "url(#glow)" : "none",
              }}
              whileHover={{ fill: FILLS.hover }}
              transition={{ duration: 0.25 }}
              stroke={FILLS.stroke}
              strokeWidth="1.2"
            />
            <text
              x={LABEL_POS[r.id].x}
              y={LABEL_POS[r.id].y}
              textAnchor="middle"
              className="pointer-events-none select-none"
              style={{
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: 0.5,
                fill: isActive ? "var(--color-cream)" : "rgba(13,31,20,0.55)",
              }}
            >
              {r.nombre.toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
