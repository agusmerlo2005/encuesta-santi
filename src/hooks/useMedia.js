import { useEffect, useState } from "react";

export function useMedia(query, fallback = false) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return fallback;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

export const useIsMobile = () => useMedia("(max-width: 767px)");
export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
// Combina ambos: si es mobile o el usuario pidió menos motion, achicar animaciones.
export const useLightFx = () => {
  const m = useIsMobile();
  const r = useReducedMotion();
  return m || r;
};
