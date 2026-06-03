import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import {
  Check,
  Hand,
  MousePointerClick,
  Sparkles,
  X,
} from "lucide-react";
import SembradoraInteractiva, { ZONAS } from "./SembradoraInteractiva";
import SurveyShell from "./SurveyShell";
import { useSurvey } from "../context/SurveyContext";

const OTRO = "Otro";

// Problemas posibles por zona (los últimos siempre "Otro" con texto libre).
const PROBLEMAS_POR_ZONA = {
  tolva: [
    "Difícil limpieza",
    "Derrames",
    "Difícil carga",
    "Poca capacidad",
    "Contaminación del producto",
    "No permite ver el nivel",
    OTRO,
  ],
  mangueras: [
    "Se tapa",
    "Pierde producto",
    "Se pincha o rompe",
    "Difícil detección de fallas",
    "Desgaste frecuente",
    "Difícil mantenimiento",
    OTRO,
  ],
  cuerpos: [
    "Aplicación desuniforme",
    "Se tapa",
    "Difícil regulación",
    "Desgaste de componentes",
    "No detecta fallas",
    "Difícil acceso para mantenimiento",
    OTRO,
  ],
  monitoreo: [
    "Información confusa",
    "Difícil de usar",
    "No detecta las fallas",
    "Alertas insuficientes",
    "Falta información en tiempo real",
    "Difícil interpretación de datos",
    OTRO,
  ],
};

export default function Step2Problemas() {
  const { problemas, problemasOtro, sembradora, set, next } = useSurvey();
  const [hoverZone, setHoverZone] = useState(null);

  const zonasSeleccionadas = Object.keys(problemas);
  const totalProblemas = Object.values(problemas).reduce((acc, arr) => acc + arr.length, 0);

  // Avanzamos cuando al menos una zona tiene al menos un tipo de problema.
  const canNext =
    zonasSeleccionadas.length > 0 &&
    zonasSeleccionadas.every((z) => problemas[z]?.length > 0);

  function toggleZona(zonaId) {
    const current = problemas[zonaId];
    if (current === undefined) {
      // Sumar zona vacía
      set({ problemas: { ...problemas, [zonaId]: [] } });
    } else {
      // Quitar zona completa
      const rest = { ...problemas };
      delete rest[zonaId];
      set({ problemas: rest });
    }
  }

  function toggleProblema(zonaId, label) {
    const current = problemas[zonaId] ?? [];
    const exists = current.includes(label);
    const nextList = exists ? current.filter((t) => t !== label) : [...current, label];
    set({ problemas: { ...problemas, [zonaId]: nextList } });
  }

  function setOtroTexto(zonaId, texto) {
    set({ problemasOtro: { ...problemasOtro, [zonaId]: texto } });
  }

  return (
    <SurveyShell
      stepNumber={2}
      kicker="Interacción"
      title="¿En qué parte de la máquina te trae más problemas?"
      subtitle="Tocá los lugares donde tenés inconvenientes y, para cada uno, decinos el tipo de problema. Podés marcar más de un punto."
      canNext={canNext}
      onNext={next}
    >
      <div className="grid lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6">
        {/* Sembradora interactiva */}
        <section className="order-1 lg:col-span-8 card p-3 sm:p-5 relative">
          <header className="flex items-center justify-between mb-3 text-[10px] uppercase tracking-[0.22em] font-mono-num">
            <div className="flex items-center gap-2 text-[var(--color-ink)]/55">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-leaf)] anim-pulse-ring" />
              MÁQUINA · ZONAS
            </div>
            <div className="flex items-center gap-1.5 text-[var(--color-leaf-2)]">
              <MousePointerClick className="w-3 h-3" />
              TOCÁ
            </div>
          </header>
          <div className="ruler-x mb-2 opacity-50" />

          <div className="relative">
            <SembradoraInteractiva
              tipo={sembradora}
              seleccionadas={zonasSeleccionadas}
              onToggle={toggleZona}
              hoverZone={hoverZone}
              onHover={setHoverZone}
            />
          </div>

          {/* Pie con instrucción / leyenda */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-mono-num text-[var(--color-ink)]/55">
            <div className="flex items-center gap-1.5">
              <Hand className="w-3.5 h-3.5" />
              {zonasSeleccionadas.length === 0
                ? "Tocá uno o más puntos sobre la máquina"
                : `${zonasSeleccionadas.length} zona${zonasSeleccionadas.length === 1 ? "" : "s"} marcada${zonasSeleccionadas.length === 1 ? "" : "s"}`}
            </div>
            {totalProblemas > 0 && (
              <div className="flex items-center gap-1.5 text-[var(--color-leaf-2)]">
                <Sparkles className="w-3.5 h-3.5" />
                {totalProblemas} problema{totalProblemas === 1 ? "" : "s"} señalado{totalProblemas === 1 ? "" : "s"}
              </div>
            )}
          </div>
        </section>

        {/* Panel resumen lateral */}
        <aside className="order-3 lg:order-2 lg:col-span-4 card-dark p-5 relative overflow-hidden">
          <div className="text-[10px] uppercase tracking-[0.22em] font-mono-num text-[var(--color-lime)]/80">
            Resumen
          </div>
          <div className="mt-2 text-2xl font-bold leading-none font-mono-num">
            {zonasSeleccionadas.length.toString().padStart(2, "0")}
            <span className="text-[var(--color-lime)]"> / {ZONAS.length}</span>
          </div>
          <div className="text-xs text-[var(--color-cream)]/70 mt-1">zonas con problemas</div>

          <div className="ruler-x my-4 opacity-30" />

          {zonasSeleccionadas.length === 0 ? (
            <p className="text-sm text-[var(--color-cream)]/70 text-pretty">
              Tu mapa de problemas aparece acá apenas marques una zona.
            </p>
          ) : (
            <ul className="space-y-2">
              <AnimatePresence initial={false}>
                {zonasSeleccionadas.map((zonaId) => {
                  const zona = ZONAS.find((z) => z.id === zonaId);
                  if (!zona) return null;
                  const tipos = problemas[zonaId] ?? [];
                  return (
                    <m.li
                      key={zonaId}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[var(--color-leaf-3)]/50 border border-[var(--color-lime)]/15"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{zona.label}</div>
                        <div className="text-[10px] uppercase tracking-[0.16em] font-mono-num text-[var(--color-cream)]/55">
                          {tipos.length === 0
                            ? "Marcá el tipo abajo"
                            : `${tipos.length} tipo${tipos.length === 1 ? "" : "s"}`}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleZona(zonaId)}
                        className="w-7 h-7 rounded-full grid place-items-center bg-[var(--color-cream)]/10 hover:bg-[var(--color-cream)]/20 text-[var(--color-cream)] transition-colors shrink-0"
                        aria-label={`Quitar ${zona.label}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </m.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          )}
        </aside>

        {/* Cards por zona con tipos de problema */}
        <section className="order-2 lg:order-3 lg:col-span-12">
          <AnimatePresence initial={false}>
            {zonasSeleccionadas.length > 0 && (
              <m.div
                key="problemas-header"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] font-mono-num text-[var(--color-ink)]/55 mb-3"
              >
                <span>2.1 · TIPO DE PROBLEMA</span>
                <span className="flex-1 ruler-x" />
              </m.div>
            )}
          </AnimatePresence>

          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            <AnimatePresence initial={false}>
              {zonasSeleccionadas.map((zonaId) => {
                const zona = ZONAS.find((z) => z.id === zonaId);
                if (!zona) return null;
                const tipos = problemas[zonaId] ?? [];
                const opciones = PROBLEMAS_POR_ZONA[zonaId] ?? [];
                const otroSelected = tipos.includes(OTRO);
                return (
                  <m.div
                    key={zonaId}
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                    className="card p-4 sm:p-5 relative"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-leaf-2)] font-mono-num">
                          Zona
                        </div>
                        <h3 className="font-bold text-base sm:text-lg leading-tight mt-0.5">
                          {zona.label}
                        </h3>
                        <div className="text-xs text-[var(--color-ink)]/55 mt-0.5">{zona.hint}</div>
                      </div>
                      <span className={`shrink-0 px-2 py-1 rounded-full text-[10px] font-bold font-mono-num ${
                        tipos.length > 0
                          ? "bg-[var(--color-leaf)] text-[var(--color-cream)]"
                          : "bg-[var(--color-bg-2)] text-[var(--color-ink)]/55"
                      }`}>
                        {tipos.length}/{opciones.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {opciones.map((label) => {
                        const selected = tipos.includes(label);
                        return (
                          <m.button
                            key={label}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => toggleProblema(zonaId, label)}
                            className={`relative text-left text-sm font-medium pl-3 pr-3 py-2 rounded-full border transition-colors flex items-center gap-2 ${
                              selected
                                ? "bg-[var(--color-leaf-3)] text-[var(--color-cream)] border-transparent"
                                : "bg-white border-[var(--color-line)] hover:border-[var(--color-leaf)]/40"
                            }`}
                            aria-pressed={selected}
                          >
                            {selected && (
                              <span className="w-4 h-4 rounded-full bg-[var(--color-lime)] grid place-items-center shrink-0">
                                <Check className="w-2.5 h-2.5 text-[var(--color-ink)]" strokeWidth={3} />
                              </span>
                            )}
                            {label}
                          </m.button>
                        );
                      })}
                    </div>

                    <AnimatePresence initial={false}>
                      {otroSelected && (
                        <m.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <input
                            type="text"
                            value={problemasOtro[zonaId] ?? ""}
                            onChange={(e) => setOtroTexto(zonaId, e.target.value)}
                            placeholder="Contanos cuál otro problema…"
                            className="mt-3 w-full text-sm px-3 py-2 rounded-xl border border-[var(--color-line)] bg-white outline-none focus:border-[var(--color-leaf)]/60"
                          />
                        </m.div>
                      )}
                    </AnimatePresence>
                  </m.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Empty state */}
          {zonasSeleccionadas.length === 0 && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="card p-6 sm:p-8 text-center"
            >
              <div className="mx-auto w-12 h-12 rounded-2xl bg-[var(--color-bg-2)] text-[var(--color-leaf-2)] grid place-items-center">
                <MousePointerClick className="w-6 h-6" />
              </div>
              <div className="mt-3 font-semibold">Empezá tocando un punto en la máquina</div>
              <p className="text-sm text-[var(--color-ink)]/60 mt-1">
                Al marcar una zona vas a poder elegir qué tipo de problema te trae.
              </p>
            </m.div>
          )}
        </section>
      </div>
    </SurveyShell>
  );
}
