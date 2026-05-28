import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Leaf } from "lucide-react";
import ProgressBar from "./ProgressBar";
import { useSurvey } from "../context/SurveyContext";

const TOTAL_STEPS = 5;

export default function SurveyShell({ stepNumber, kicker, title, subtitle, canNext, onNext, children }) {
  const { prev, step } = useSurvey();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Fondo */}
      <div className="absolute inset-0 bg-topo" />
      <div className="absolute inset-0 bg-surcos opacity-50" />
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[var(--color-lime)] opacity-25 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-7 pb-24">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[var(--color-leaf-2)] grid place-items-center text-[var(--color-lime)] shadow-[var(--shadow-soft)]">
              <Leaf className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink)]/55">Fertilización en Siembra</div>
              <div className="text-sm font-semibold">Encuesta para productores</div>
            </div>
          </div>
          <div className="hidden sm:block text-xs text-[var(--color-ink)]/55">Paso {stepNumber} de {TOTAL_STEPS}</div>
        </header>

        {/* Progress */}
        <div className="mb-8">
          <ProgressBar step={stepNumber} total={TOTAL_STEPS} />
        </div>

        {/* Header del paso */}
        <motion.div
          key={`hdr-${stepNumber}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-grid place-items-center w-9 h-9 rounded-full bg-[var(--color-ink)] text-[var(--color-lime)] text-sm font-bold">
              {stepNumber}
            </span>
            <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-ink)]/55">{kicker}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance leading-[1.05]">{title}</h2>
          {subtitle && <p className="mt-2 text-[var(--color-ink)]/65 text-pretty">{subtitle}</p>}
        </motion.div>

        {/* Cuerpo */}
        <motion.div
          key={`body-${stepNumber}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          {children}
        </motion.div>

        {/* Footer nav */}
        <div className="mt-10 flex items-center justify-between gap-3">
          <button onClick={prev} disabled={step <= 1} className="btn-ghost text-sm disabled:opacity-30 disabled:cursor-not-allowed">
            <ArrowLeft className="w-4 h-4" />
            ATRÁS
          </button>
          <div className="text-xs text-[var(--color-ink)]/45 hidden sm:block">
            {canNext ? "Listo — podés continuar" : "Completá las preguntas para avanzar"}
          </div>
          <button onClick={onNext} disabled={!canNext} className="btn-primary text-sm">
            SIGUIENTE
            <span className="grid place-items-center w-6 h-6 rounded-full bg-[var(--color-lime)] text-[var(--color-ink)]">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
