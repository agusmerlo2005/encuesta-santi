import { m } from "framer-motion";
import { ArrowLeft, ArrowRight, Leaf } from "lucide-react";
import ProgressBar from "./ProgressBar";
import { useSurvey } from "../context/SurveyContext";

const TOTAL_STEPS = 3;

export default function SurveyShell({ stepNumber, kicker, title, subtitle, canNext, onNext, nextLabel = "SIGUIENTE", children }) {
  const { prev, step } = useSurvey();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Fondo */}
      <div className="absolute inset-0 bg-topo" />
      <div className="absolute inset-0 bg-surcos opacity-50" />
      <div className="blob -top-40 -right-40 w-[70vw] max-w-[520px] aspect-square bg-[var(--color-lime)] opacity-25" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-28 sm:pb-12">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--color-leaf-2)] grid place-items-center text-[var(--color-lime)] shadow-[var(--shadow-soft)] shrink-0">
              <Leaf className="w-4 h-4" />
            </div>
            <div className="leading-tight min-w-0">
              <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink)]/55">Fertilización en Siembra</div>
              <div className="text-sm font-semibold truncate">Encuesta para productores</div>
            </div>
          </div>
          <div className="text-[10px] sm:text-xs text-[var(--color-ink)]/55 font-mono-num shrink-0">
            <span className="hidden sm:inline">Paso {stepNumber} de {TOTAL_STEPS}</span>
            <span className="sm:hidden">{stepNumber}/{TOTAL_STEPS}</span>
          </div>
        </header>

        {/* Progress */}
        <div className="mb-7 sm:mb-8">
          <ProgressBar step={stepNumber} total={TOTAL_STEPS} />
        </div>

        {/* Eyebrow code line */}
        <div className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[var(--color-ink)]/55 font-mono-num">
          <span>STEP.0{stepNumber}</span>
          <span className="flex-1 ruler-x" />
          <span>{kicker}</span>
        </div>

        {/* Header del paso */}
        <m.div
          key={`hdr-${stepNumber}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-7 sm:mb-8"
        >
          <div className="flex items-start gap-3 mb-2">
            <span className="inline-grid place-items-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--color-ink)] text-[var(--color-lime)] text-sm font-bold font-mono-num shrink-0">
              {stepNumber}
            </span>
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-ink)]/55 mb-1">{kicker}</div>
              <h2 className="text-[26px] sm:text-3xl lg:text-4xl font-bold tracking-tight text-balance leading-[1.05]">{title}</h2>
            </div>
          </div>
          {subtitle && <p className="mt-2 text-sm sm:text-base text-[var(--color-ink)]/65 text-pretty">{subtitle}</p>}
        </m.div>

        {/* Cuerpo */}
        <m.div
          key={`body-${stepNumber}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          {children}
        </m.div>

        {/* Footer nav sticky en mobile */}
        <div className="mt-10 hidden sm:flex items-center justify-between gap-3">
          <button onClick={prev} disabled={step <= 1} className="btn-ghost text-sm disabled:opacity-30 disabled:cursor-not-allowed">
            <ArrowLeft className="w-4 h-4" />
            ATRÁS
          </button>
          <div className="text-xs text-[var(--color-ink)]/45">
            {canNext ? "Listo — podés continuar" : "Completá las preguntas para avanzar"}
          </div>
          <button onClick={onNext} disabled={!canNext} className="btn-primary text-sm">
            {nextLabel}
            <span className="grid place-items-center w-6 h-6 rounded-full bg-[var(--color-lime)] text-[var(--color-ink)]">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* Sticky bottom bar mobile */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-20 bg-[var(--color-bg)]/85 backdrop-blur-md border-t border-[var(--color-line)]">
        <div className="px-4 py-3 flex items-center gap-3">
          <button onClick={prev} disabled={step <= 1} className="btn-ghost text-xs disabled:opacity-30 disabled:cursor-not-allowed shrink-0">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex-1 text-[11px] text-[var(--color-ink)]/55 text-center font-mono-num">
            {canNext ? "Listo — continuá" : "Faltan respuestas"}
          </div>
          <button onClick={onNext} disabled={!canNext} className="btn-primary text-xs">
            {nextLabel}
            <span className="grid place-items-center w-5 h-5 rounded-full bg-[var(--color-lime)] text-[var(--color-ink)]">
              <ArrowRight className="w-3 h-3" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
