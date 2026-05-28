// Ilustración SVG estilizada de una sembradora con tanque (air drill).
// Pensada para usarse como hero gráfico — colores agro, líneas trazadas, sin fondo.

export default function SembradoraSVG({ className = "", animate = true }) {
  return (
    <svg
      viewBox="0 0 640 360"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        <linearGradient id="tank" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1a3525" />
          <stop offset="1" stopColor="#0d1f14" />
        </linearGradient>
        <linearGradient id="frame" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2f6f3f" />
          <stop offset="1" stopColor="#1f4d2c" />
        </linearGradient>
        <radialGradient id="wheel" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#1a3525" />
          <stop offset="0.6" stopColor="#0d1f14" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
      </defs>

      {/* horizonte / piso */}
      <line x1="0" y1="298" x2="640" y2="298" stroke="#0d1f14" strokeOpacity="0.15" strokeDasharray="2 6" />

      {/* lanza */}
      <path d="M50 230 L150 215" stroke="url(#frame)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="50" cy="230" r="6" fill="#0d1f14" />

      {/* tolva/tanque grande */}
      <g transform="translate(150 50)">
        <rect x="0" y="40" width="220" height="150" rx="20" fill="url(#tank)" />
        <rect x="0" y="40" width="220" height="150" rx="20" fill="url(#tank)" />
        {/* tapa */}
        <rect x="70" y="22" width="80" height="22" rx="10" fill="#1a3525" />
        <rect x="92" y="6" width="36" height="22" rx="6" fill="#2f6f3f" />
        {/* indicador */}
        <rect x="180" y="60" width="14" height="60" rx="3" fill="#b8f04a" opacity="0.85" />
        <rect x="180" y="60" width="14" height="60" rx="3" fill="white" opacity="0.06" />
        {/* tornillería decorativa */}
        {Array.from({ length: 6 }).map((_, i) => (
          <circle key={i} cx={20 + i * 36} cy={50} r="2.5" fill="#b8f04a" opacity="0.5" />
        ))}
      </g>

      {/* chasis */}
      <rect x="120" y="225" width="430" height="14" rx="4" fill="url(#frame)" />

      {/* barras de siembra (cuerpos surcadores) */}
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
      <g transform="translate(180 280)" className={animate ? "anim-float" : ""}>
        <circle r="38" fill="url(#wheel)" />
        <circle r="24" fill="#0d1f14" stroke="#2f6f3f" strokeWidth="3" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1="-22"
            x2="0"
            y2="22"
            stroke="#2f6f3f"
            strokeWidth="2"
            transform={`rotate(${i * 22.5})`}
          />
        ))}
      </g>

      {/* rueda derecha */}
      <g transform="translate(500 280)">
        <circle r="38" fill="url(#wheel)" />
        <circle r="24" fill="#0d1f14" stroke="#2f6f3f" strokeWidth="3" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1="-22"
            x2="0"
            y2="22"
            stroke="#2f6f3f"
            strokeWidth="2"
            transform={`rotate(${i * 22.5})`}
          />
        ))}
      </g>

      {/* gotitas de fertilizante */}
      <g opacity="0.9">
        {[160, 220, 280, 340, 400, 460, 520].map((x, i) => (
          <circle key={x} cx={x} cy={290 + (i % 2) * 4} r="2.2" fill="#b8f04a" />
        ))}
      </g>
    </svg>
  );
}
