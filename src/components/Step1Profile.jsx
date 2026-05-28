import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  Check,
  Droplet,
  Layers,
  MapPin,
  MinusCircle,
  Mountain,
  Package,
  Sprout,
  Tractor,
  TreePine,
  Truck,
  Wheat,
  Wind,
} from "lucide-react";
import ArgentinaMap from "./ArgentinaMap";
import SurveyShell from "./SurveyShell";
import { useSurvey } from "../context/SurveyContext";
import { ALL_PROVINCIAS, REGIONS } from "../data/regions";

const TAMANIOS = [
  { id: "hasta-200", label: "Hasta 200 ha", icon: Sprout, scale: 0.8 },
  { id: "200-800", label: "200 – 800 ha", icon: Wheat, scale: 1 },
  { id: "800-2500", label: "800 – 2500 ha", icon: TreePine, scale: 1.18 },
  { id: "+2500", label: "+2500 ha", icon: Mountain, scale: 1.35 },
];

const TIPOS_FERT = [
  { id: "liquida", label: "Líquida", icon: Droplet, hint: "UAN, soluciones" },
  { id: "solida", label: "Sólida", icon: Package, hint: "Urea, MAP" },
  { id: "ambas", label: "Ambas", icon: Layers, hint: "Combinada" },
  { id: "no-usa", label: "No usa", icon: MinusCircle, hint: "No fertiliza" },
];

const SEMBRADORAS = [
  {
    id: "tiro-de-punta",
    label: "Tiro de punta",
    hint: "Tradicional · enganche frontal",
    illust: TiroDePuntaIllustration,
  },
  {
    id: "air-drill",
    label: "Air drill",
    hint: "Neumática · tanque presurizado",
    illust: AirDrillIllustration,
  },
];

const MODOS_FERT = [
  { id: "en-sembradora", label: "En sembradora", icon: Tractor, hint: "Aplicación durante la siembra" },
  { id: "al-voleo", label: "Al voleo", icon: Wind, hint: "Esparcida en superficie" },
  { id: "presiembra", label: "Presiembra", icon: Sprout, hint: "Antes de sembrar" },
  { id: "servicio-contratado", label: "Servicio contratado", icon: Truck, hint: "Tercerizado" },
  { id: "combinado", label: "Combinado", icon: Layers, hint: "Más de una vía" },
];

export default function Step1Profile() {
  const { provincia, tamanio, tipoFertilizacion, sembradora, modoFertilizacion, set, next } = useSurvey();

  const canNext = !!provincia && !!tamanio && !!tipoFertilizacion && !!sembradora && !!modoFertilizacion;

  return (
    <SurveyShell
      stepNumber={1}
      kicker="Tu perfil"
      title="Para empezar, contanos sobre vos"
      subtitle="Esto nos ayuda a entender el contexto de tu producción. Tarda menos de un minuto."
      canNext={canNext}
      onNext={next}
    >
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Provincia */}
        <QuestionCard
          className="lg:col-span-7"
          number="1.1"
          title="¿En qué provincia o región producís?"
          done={!!provincia}
        >
          <ProvinciaPicker
            value={provincia}
            onChange={(p) => set({ provincia: p })}
          />
        </QuestionCard>

        {/* Tamaño */}
        <QuestionCard
          className="lg:col-span-5"
          number="1.2"
          title="¿Qué tamaño tiene tu explotación?"
          done={!!tamanio}
        >
          <div className="grid grid-cols-2 gap-3">
            {TAMANIOS.map((t) => {
              const Icon = t.icon;
              const active = tamanio === t.id;
              return (
                <motion.button
                  key={t.id}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => set({ tamanio: t.id })}
                  className={`relative card p-4 text-left transition-all ${
                    active
                      ? "ring-2 ring-[var(--color-leaf)] bg-[var(--color-leaf-3)] text-[var(--color-cream)]"
                      : "hover:border-[var(--color-leaf)]/40"
                  }`}
                >
                  <motion.div
                    animate={{ scale: t.scale, color: active ? "var(--color-lime)" : "var(--color-leaf-2)" }}
                    transition={{ type: "spring", stiffness: 200, damping: 18 }}
                    className="origin-left"
                  >
                    <Icon className="w-7 h-7" />
                  </motion.div>
                  <div className="mt-3 font-semibold text-sm">{t.label}</div>
                  {active && (
                    <motion.div
                      layoutId="tam-check"
                      className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[var(--color-lime)] grid place-items-center"
                    >
                      <Check className="w-3.5 h-3.5 text-[var(--color-ink)]" strokeWidth={3} />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </QuestionCard>

        {/* Tipo de fertilización */}
        <QuestionCard
          className="lg:col-span-5"
          number="1.3"
          title="¿Qué tipo de fertilización utilizás?"
          done={!!tipoFertilizacion}
        >
          <div className="grid grid-cols-2 gap-2.5">
            {TIPOS_FERT.map((t) => {
              const Icon = t.icon;
              const active = tipoFertilizacion === t.id;
              return (
                <motion.button
                  key={t.id}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => set({ tipoFertilizacion: t.id })}
                  className={`relative card p-4 text-left transition-all ${
                    active
                      ? "ring-2 ring-[var(--color-leaf)] bg-[var(--color-leaf-3)] text-[var(--color-cream)]"
                      : "hover:border-[var(--color-leaf)]/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl grid place-items-center ${
                        active
                          ? "bg-[var(--color-lime)] text-[var(--color-ink)]"
                          : "bg-[var(--color-bg-2)] text-[var(--color-leaf-2)]"
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t.label}</div>
                      <div className={`text-[11px] ${active ? "opacity-80" : "text-[var(--color-ink)]/55"}`}>{t.hint}</div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </QuestionCard>

        {/* Sembradora */}
        <QuestionCard
          className="lg:col-span-7"
          number="1.4"
          title="¿Qué tipo de sembradora utilizás?"
          done={!!sembradora}
        >
          <div className="grid sm:grid-cols-2 gap-3">
            {SEMBRADORAS.map((s) => {
              const Illust = s.illust;
              const active = sembradora === s.id;
              return (
                <motion.button
                  key={s.id}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => set({ sembradora: s.id })}
                  className={`relative card p-4 text-left overflow-hidden group transition-all ${
                    active
                      ? "ring-2 ring-[var(--color-leaf)] bg-[var(--color-leaf-3)] text-[var(--color-cream)]"
                      : "hover:border-[var(--color-leaf)]/40"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-bold">{s.label}</div>
                      <div className={`text-xs mt-0.5 ${active ? "opacity-80" : "text-[var(--color-ink)]/55"}`}>{s.hint}</div>
                    </div>
                    {active ? (
                      <span className="w-6 h-6 rounded-full bg-[var(--color-lime)] grid place-items-center">
                        <Check className="w-3.5 h-3.5 text-[var(--color-ink)]" strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="text-[10px] uppercase tracking-[0.16em] opacity-50">elegir</span>
                    )}
                  </div>
                  <div className="mt-3 h-24 relative">
                    <Illust active={active} />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </QuestionCard>

        {/* Modo de fertilización */}
        <QuestionCard
          className="lg:col-span-12"
          number="1.5"
          title="¿De qué manera fertilizás?"
          done={!!modoFertilizacion}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {MODOS_FERT.map((m, i) => {
              const Icon = m.icon;
              const active = modoFertilizacion === m.id;
              return (
                <motion.button
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => set({ modoFertilizacion: m.id })}
                  className={`relative card p-4 text-left transition-all overflow-hidden ${
                    active
                      ? "ring-2 ring-[var(--color-leaf)] bg-[var(--color-leaf-3)] text-[var(--color-cream)]"
                      : "hover:border-[var(--color-leaf)]/40"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl grid place-items-center mb-3 ${
                      active
                        ? "bg-[var(--color-lime)] text-[var(--color-ink)]"
                        : "bg-[var(--color-bg-2)] text-[var(--color-leaf-2)]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="font-semibold text-sm leading-tight">{m.label}</div>
                  <div className={`text-[11px] mt-0.5 ${active ? "opacity-80" : "text-[var(--color-ink)]/55"}`}>{m.hint}</div>
                  {active && (
                    <motion.div
                      layoutId="modo-glow"
                      className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-[var(--color-lime)]/15 blur-2xl pointer-events-none"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </QuestionCard>
      </div>
    </SurveyShell>
  );
}

/* ---------- subcomponentes ---------- */

function QuestionCard({ className = "", number, title, done, children }) {
  return (
    <section className={`card p-5 sm:p-6 relative ${className}`}>
      <header className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-bold tracking-[0.16em] text-[var(--color-leaf-2)]">
            {number}
          </span>
          <h3 className="font-semibold text-[15px] sm:text-base">{title}</h3>
        </div>
        <AnimatePresence>
          {done && (
            <motion.span
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="w-6 h-6 rounded-full bg-[var(--color-leaf)] grid place-items-center text-white"
            >
              <Check className="w-3.5 h-3.5" strokeWidth={3} />
            </motion.span>
          )}
        </AnimatePresence>
      </header>
      {children}
    </section>
  );
}

function ProvinciaPicker({ value, onChange }) {
  const [activeRegion, setActiveRegion] = useState(value?.region ?? null);

  const provincias = activeRegion
    ? ALL_PROVINCIAS.filter((p) => p.region === activeRegion)
    : [];

  return (
    <div className="grid sm:grid-cols-2 gap-4 items-start">
      <div className="relative bg-[var(--color-bg-2)]/60 rounded-2xl p-2 border border-[var(--color-line)]">
        <ArgentinaMap
          activeRegionId={value?.region ?? activeRegion}
          onSelect={(r) => {
            setActiveRegion(r.id);
            // Si la región cambia, limpiamos la provincia actual.
            if (value && value.region !== r.id) onChange(null);
          }}
        />
        <div className="absolute bottom-3 left-3 right-3 text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink)]/50 flex items-center gap-1.5">
          <MapPin className="w-3 h-3" /> Tocá una región
        </div>
      </div>

      <div className="space-y-3">
        {!activeRegion && !value && (
          <div className="text-sm text-[var(--color-ink)]/60">
            Elegí primero una región en el mapa para ver las provincias.
          </div>
        )}
        {activeRegion && (
          <>
            <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink)]/50">
              {REGIONS.find((r) => r.id === activeRegion)?.nombre} · provincias
            </div>
            <div className="flex flex-wrap gap-2">
              {provincias.map((p) => {
                const active = value?.provincia === p.provincia;
                return (
                  <motion.button
                    key={p.provincia}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onChange(p)}
                    className={`text-sm px-3 py-1.5 rounded-full border transition-all ${
                      active
                        ? "bg-[var(--color-leaf-2)] text-[var(--color-cream)] border-transparent shadow-[var(--shadow-soft)]"
                        : "bg-white border-[var(--color-line)] hover:border-[var(--color-leaf)]/40"
                    }`}
                  >
                    {p.provincia}
                  </motion.button>
                );
              })}
            </div>
          </>
        )}
        {value && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--color-leaf-3)] text-[var(--color-cream)] text-sm"
          >
            <MapPin className="w-4 h-4 text-[var(--color-lime)]" />
            Producís en <span className="font-semibold">{value.provincia}</span>
            <span className="opacity-60">· {value.regionNombre}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function TiroDePuntaIllustration({ active }) {
  const c = active ? "#d8ff7a" : "#2f6f3f";
  const c2 = active ? "#b8f04a" : "#1f4d2c";
  return (
    <svg viewBox="0 0 240 100" className="w-full h-full">
      {/* enganche */}
      <line x1="6" y1="62" x2="56" y2="55" stroke={c2} strokeWidth="3" strokeLinecap="round" />
      <circle cx="6" cy="62" r="3" fill={c2} />
      {/* tolva */}
      <rect x="56" y="20" width="120" height="42" rx="6" fill={c2} />
      <rect x="68" y="10" width="36" height="12" rx="3" fill={c} />
      <rect x="116" y="10" width="36" height="12" rx="3" fill={c} />
      {/* chasis */}
      <rect x="56" y="62" width="160" height="6" fill={c2} />
      {/* surcadores */}
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i} transform={`translate(${66 + i * 22} 68)`}>
          <rect x="-1.5" y="0" width="3" height="10" fill={c2} />
          <circle cx="0" cy="14" r="4" fill={active ? "#0d1f14" : "#143a1f"} />
        </g>
      ))}
      {/* rueda */}
      <circle cx="218" cy="78" r="14" fill={active ? "#0d1f14" : "#143a1f"} />
      <circle cx="218" cy="78" r="6" fill={c} />
    </svg>
  );
}

function AirDrillIllustration({ active }) {
  const c = active ? "#d8ff7a" : "#2f6f3f";
  const c2 = active ? "#b8f04a" : "#1f4d2c";
  const dark = active ? "#0d1f14" : "#143a1f";
  return (
    <svg viewBox="0 0 240 100" className="w-full h-full">
      {/* tanque grande presurizado */}
      <ellipse cx="80" cy="40" rx="60" ry="28" fill={c2} />
      <ellipse cx="80" cy="32" rx="36" ry="6" fill={c} opacity="0.5" />
      <rect x="76" y="6" width="8" height="14" rx="2" fill={c2} />
      {/* mangueras */}
      <path d="M 140 40 C 170 40, 175 70, 200 72" stroke={c2} strokeWidth="3" fill="none" />
      <path d="M 140 50 C 175 50, 180 78, 215 78" stroke={c2} strokeWidth="3" fill="none" />
      {/* barra de surcadores */}
      <rect x="150" y="68" width="80" height="5" fill={c2} />
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i} transform={`translate(${158 + i * 16} 73)`}>
          <rect x="-1" y="0" width="2" height="10" fill={c2} />
          <circle cx="0" cy="14" r="3.5" fill={dark} />
        </g>
      ))}
      {/* ruedas */}
      <circle cx="36" cy="78" r="12" fill={dark} />
      <circle cx="36" cy="78" r="5" fill={c} />
      <circle cx="124" cy="78" r="12" fill={dark} />
      <circle cx="124" cy="78" r="5" fill={c} />
    </svg>
  );
}
