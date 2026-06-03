import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { AlertCircle, Check, Lightbulb, PencilLine } from "lucide-react";
import { ZONAS } from "./SembradoraInteractiva";
import SurveyShell from "./SurveyShell";
import { useSurvey } from "../context/SurveyContext";
import { buildPayload, submitRespuesta } from "../lib/sheets";

const MAX_SOLUCIONES = 3;
const MAX_COMENTARIO = 120;

// Soluciones posibles por zona. Se despliegan según dónde se detectaron
// problemas en el paso anterior. La última siempre "Otro".
const SOLUCIONES_POR_ZONA = {
  tolva: [
    "Mayor capacidad de carga",
    "Indicador de nivel visible",
    "Sistema de carga más rápido",
    "Boca de carga más accesible",
    "Sistema de lavado interno",
    "Menos derrames durante la carga",
    "Tapa más segura/hermética",
    "Limpieza más sencilla",
    "Otro",
  ],
  mangueras: [
    "Sensor de taponamiento",
    "Alerta automática de fallas",
    "Mangueras más resistentes",
    "Menos cantidad de mangueras",
    "Identificación rápida de la línea afectada",
    "Fácil acceso para mantenimiento",
    "Sistema autolimpiante",
    "Monitoreo de caudal por línea",
    "Otro",
  ],
  cuerpos: [
    "Detección automática de fallas",
    "Mayor precisión de aplicación",
    "Regulación más sencilla",
    "Menor mantenimiento",
    "Acceso rápido para limpieza",
    "Componentes más resistentes",
    "Monitoreo individual por cuerpo",
    "Menor riesgo de taponamiento",
    "Otro",
  ],
  monitoreo: [
    "Pantalla más simple",
    "Información más clara",
    "Alertas más visibles",
    "Monitoreo en tiempo real",
    "Aplicación desde celular",
    "Mapa de aplicación",
    "Diagnóstico automático de problemas",
    "Configuración más sencilla",
    "Otro",
  ],
};

const zonaLabel = (id) => ZONAS.find((z) => z.id === id)?.label ?? id;

export default function Step3Soluciones() {
  const survey = useSurvey();
  const { problemas, problemasOtro, soluciones, comentario, set, next } = survey;
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  // Sólo las zonas donde se marcó al menos un problema en el paso 2.
  const zonasConProblema = Object.keys(problemas).filter(
    (z) => (problemas[z]?.length ?? 0) > 0 && SOLUCIONES_POR_ZONA[z],
  );

  const canNext = soluciones.length > 0 && !enviando;
  const lleno = soluciones.length >= MAX_SOLUCIONES;

  async function handleFinish() {
    setEnviando(true);
    setError(null);
    try {
      await submitRespuesta(buildPayload(survey));
      next();
    } catch (e) {
      setError(e?.message || "No se pudo enviar. Probá de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  function toggleSolucion(key) {
    const exists = soluciones.includes(key);
    if (!exists && lleno) return; // tope de 3
    const nextList = exists
      ? soluciones.filter((s) => s !== key)
      : [...soluciones, key];
    set({ soluciones: nextList });
  }

  return (
    <SurveyShell
      stepNumber={3}
      kicker="Soluciones"
      title="¿Qué te ayudaría más para resolver estos problemas?"
      subtitle={`Elegí hasta ${MAX_SOLUCIONES} opciones que consideres prioritarias.`}
      canNext={canNext}
      onNext={handleFinish}
      nextLabel={enviando ? "ENVIANDO…" : "FINALIZAR"}
    >
      {/* Resumen de problemas del paso anterior */}
      <div className="card bg-[var(--color-bg-2)]/60 p-4 sm:p-5 mb-5 sm:mb-6">
        <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-[var(--color-ink)]/70 mb-3">
          <PencilLine className="w-4 h-4 text-[var(--color-leaf-2)]" />
          Problemas que seleccionaste en el paso anterior:
        </div>
        <div className="flex flex-wrap gap-2">
          {zonasConProblema.flatMap((zonaId) =>
            (problemas[zonaId] ?? []).map((prob) => {
              const texto =
                prob === "Otro" && problemasOtro[zonaId]
                  ? `${zonaLabel(zonaId)} – ${problemasOtro[zonaId]}`
                  : `${zonaLabel(zonaId)} – ${prob}`;
              return (
                <span
                  key={`${zonaId}-${prob}`}
                  className="text-xs sm:text-sm px-3 py-1.5 rounded-full bg-white border border-[var(--color-line)]"
                >
                  {texto}
                </span>
              );
            }),
          )}
          {zonasConProblema.length === 0 && (
            <span className="text-sm text-[var(--color-ink)]/55">
              No marcaste problemas en el paso anterior.
            </span>
          )}
        </div>
      </div>

      {/* Contador de selección */}
      <div className="flex items-center justify-between mb-3 text-[10px] uppercase tracking-[0.22em] font-mono-num text-[var(--color-ink)]/55">
        <span>3.1 · Prioridades</span>
        <span className={lleno ? "text-[var(--color-leaf-2)]" : ""}>
          {soluciones.length}/{MAX_SOLUCIONES} elegidas
        </span>
      </div>

      {/* Soluciones por zona */}
      <div className="space-y-6">
        {zonasConProblema.map((zonaId) => {
          const opciones = SOLUCIONES_POR_ZONA[zonaId];
          return (
            <section key={zonaId}>
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-sm sm:text-base font-bold">
                  {zonaLabel(zonaId)}
                  <span className="text-[var(--color-ink)]/45 font-normal"> · ¿qué te ayudaría más?</span>
                </h3>
                <span className="flex-1 ruler-x" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                {opciones.map((label) => {
                  const key = `${zonaId}::${label}`;
                  const selected = soluciones.includes(key);
                  const disabled = !selected && lleno;
                  return (
                    <m.button
                      key={key}
                      whileTap={{ scale: disabled ? 1 : 0.97 }}
                      onClick={() => toggleSolucion(key)}
                      disabled={disabled}
                      aria-pressed={selected}
                      className={`relative text-left p-3.5 sm:p-4 rounded-2xl border transition-colors gpu ${
                        selected
                          ? "bg-[var(--color-leaf-3)] text-[var(--color-cream)] border-transparent"
                          : disabled
                            ? "bg-white border-[var(--color-line)] opacity-40 cursor-not-allowed"
                            : "bg-white border-[var(--color-line)] hover:border-[var(--color-leaf)]/40"
                      }`}
                    >
                      <span
                        className={`absolute top-3 right-3 w-5 h-5 rounded-md border grid place-items-center transition-colors ${
                          selected
                            ? "bg-[var(--color-lime)] border-transparent"
                            : "border-[var(--color-line)] bg-white"
                        }`}
                      >
                        {selected && <Check className="w-3 h-3 text-[var(--color-ink)]" strokeWidth={3} />}
                      </span>
                      <div className="pr-7 font-semibold text-sm leading-snug">{label}</div>
                    </m.button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Comentario libre */}
      <div className="card p-4 sm:p-5 mt-6">
        <label htmlFor="comentario" className="flex items-center gap-2 text-sm font-semibold mb-3">
          <Lightbulb className="w-4 h-4 text-[var(--color-leaf-2)]" />
          ¿Tenés otra idea? Contanos brevemente:
        </label>
        <div className="relative">
          <textarea
            id="comentario"
            rows={3}
            maxLength={MAX_COMENTARIO}
            value={comentario}
            onChange={(e) => set({ comentario: e.target.value })}
            placeholder="Escribí tu respuesta…"
            className="w-full text-sm px-3.5 py-3 rounded-xl border border-[var(--color-line)] bg-white outline-none resize-none focus:border-[var(--color-leaf)]/60"
          />
          <span className="absolute bottom-2.5 right-3 text-[11px] font-mono-num text-[var(--color-ink)]/45">
            {comentario.length}/{MAX_COMENTARIO}
          </span>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <m.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mt-4 flex items-start gap-2.5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <div>
              <span className="font-semibold">No se pudo enviar. </span>
              {error} Revisá la conexión y tocá FINALIZAR de nuevo.
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </SurveyShell>
  );
}
