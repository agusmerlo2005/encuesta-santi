import { AnimatePresence, motion } from "framer-motion";
import { SurveyProvider, useSurvey } from "./context/SurveyContext";
import Landing from "./components/Landing";
import Step1Profile from "./components/Step1Profile";
import "./App.css";

function StepRouter() {
  const { step } = useSurvey();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {step === 0 && <Landing />}
        {step === 1 && <Step1Profile />}
        {step >= 2 && <PlaceholderStep step={step} />}
      </motion.div>
    </AnimatePresence>
  );
}

function PlaceholderStep({ step }) {
  const { prev } = useSurvey();
  return (
    <div className="min-h-screen grid place-items-center px-6 text-center">
      <div className="card p-10 max-w-md">
        <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-leaf-2)]">
          Paso {step}
        </div>
        <h2 className="text-2xl font-bold mt-2">Próxima entrega</h2>
        <p className="mt-2 text-[var(--color-ink)]/65">
          Pasame la información de este paso y lo agregamos a la encuesta.
        </p>
        <button onClick={prev} className="btn-ghost mt-6 mx-auto">← Volver</button>
      </div>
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
