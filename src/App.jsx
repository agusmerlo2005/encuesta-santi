import { AnimatePresence, m } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { SurveyProvider, useSurvey } from "./context/SurveyContext";
import Landing from "./components/Landing";
import Step1Profile from "./components/Step1Profile";
import Step2Problemas from "./components/Step2Problemas";
import Step3Soluciones from "./components/Step3Soluciones";
import "./App.css";

function StepRouter() {
  const { step } = useSurvey();

  return (
    <AnimatePresence mode="wait">
      <m.div
        key={step}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {step === 0 && <Landing />}
        {step === 1 && <Step1Profile />}
        {step === 2 && <Step2Problemas />}
        {step === 3 && <Step3Soluciones />}
        {step >= 4 && <Gracias />}
      </m.div>
    </AnimatePresence>
  );
}

function Gracias() {
  const { reset } = useSurvey();
  return (
    <div className="relative min-h-screen grid place-items-center px-6 text-center overflow-hidden">
      <div className="absolute inset-0 bg-topo" />
      <div className="absolute inset-0 bg-surcos opacity-50" />
      <div className="blob -top-40 -right-40 w-[70vw] max-w-[520px] aspect-square bg-[var(--color-lime)] opacity-25" />
      <m.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 card p-8 sm:p-10 max-w-md"
      >
        <m.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.15 }}
          className="mx-auto w-16 h-16 rounded-2xl bg-[var(--color-leaf)] text-[var(--color-cream)] grid place-items-center"
        >
          <Check className="w-8 h-8" strokeWidth={3} />
        </m.div>
        <h2 className="text-2xl sm:text-3xl font-bold mt-5">¡Gracias por participar!</h2>
        <p className="mt-2 text-[var(--color-ink)]/65 text-pretty">
          Tu experiencia nos ayuda a diseñar mejores soluciones de fertilización
          en siembra. Cada respuesta cuenta.
        </p>
        <button onClick={reset} className="btn-ghost mt-7 mx-auto">
          <RotateCcw className="w-4 h-4" />
          Responder de nuevo
        </button>
      </m.div>
    </div>
  );
}

export default function App() {
  return (
    <SurveyProvider>
      <StepRouter />
    </SurveyProvider>
  );
}
