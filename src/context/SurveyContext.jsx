import { createContext, useContext, useMemo, useState } from "react";

const SurveyContext = createContext(null);

const INITIAL = {
  // Step 0 = landing, 1..N = preguntas
  step: 0,
  // Step 1 - TU PERFIL
  provincia: null,        // { provincia: "Córdoba", region: "pampa", regionNombre: "Pampa Húmeda" }
  tamanio: null,          // "hasta-200" | "200-800" | "800-2500" | "+2500"
  tipoFertilizacion: null,// "liquida" | "solida" | "ambas" | "no-usa"
  sembradora: null,       // "tiro-de-punta" | "air-drill"
  modoFertilizacion: null,// "en-sembradora" | "al-voleo" | "presiembra" | "servicio-contratado" | "combinado"
  // Step 2 - INTERACCIÓN: en qué zona de la máquina hay problemas y de qué tipo.
  // Forma: { [zonaId]: ["se-tapa", "se-rompe", ...] }
  problemas: {},
};

export function SurveyProvider({ children }) {
  const [state, setState] = useState(INITIAL);

  const value = useMemo(
    () => ({
      ...state,
      set: (patch) => setState((s) => ({ ...s, ...patch })),
      next: () => setState((s) => ({ ...s, step: s.step + 1 })),
      prev: () => setState((s) => ({ ...s, step: Math.max(0, s.step - 1) })),
      goTo: (step) => setState((s) => ({ ...s, step })),
      reset: () => setState(INITIAL),
    }),
    [state],
  );

  return <SurveyContext.Provider value={value}>{children}</SurveyContext.Provider>;
}

export function useSurvey() {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error("useSurvey debe usarse dentro de <SurveyProvider>");
  return ctx;
}
