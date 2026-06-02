import { m, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Clock,
  Leaf,
  Radio,
  ShieldCheck,
  Users,
} from "lucide-react";
import SembradoraSVG from "./SembradoraSVG";
import { useSurvey } from "../context/SurveyContext";

const ROTATE_WORDS = ["FERTILIZACIÓN", "SIEMBRA", "PRODUCCIÓN", "EFICIENCIA"];

const STATS = [
  { icon: Users, title: "EXPERIENCIA REAL", body: "Tu opinión genera cambios reales." },
  { icon: Clock, title: "TOMA 3 MINUTOS", body: "Es rápido, simple e interactivo." },
  { icon: BarChart3, title: "RESULTADOS EN VIVO", body: "Vas a ver cómo otros productores piensan." },
  { icon: ShieldCheck, title: "SUMÁ TU VOZ", body: "Cada respuesta cuenta." },
];

const TICKER_ITEMS = [
  "TU CAMPO",
  "TU EXPERIENCIA",
  "NUESTRO FUTURO",
  "FERTILIZACIÓN INTELIGENTE",
  "DATOS DEL PRODUCTOR",
  "INVESTIGACIÓN ABIERTA",
  "CAMPAÑA 2026",
];

export default function Landing() {
  const { next } = useSurvey();
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setWordIdx((i) => (i + 1) % ROTATE_WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  // Parallax con rAF — un único frame por refresco real del navegador.
  const containerRef = useRef(null);
  const rafRef = useRef(0);
  const pending = useRef({ x: 0, y: 0 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 14, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 50, damping: 14, mass: 0.6 });
  const tx1 = useTransform(sx, (v) => v * 24);
  const ty1 = useTransform(sy, (v) => v * 24);
  const tx2 = useTransform(sx, (v) => v * -12);
  const ty2 = useTransform(sy, (v) => v * -12);

  const onMove = useCallback(
    (e) => {
      const r = containerRef.current?.getBoundingClientRect();
      if (!r) return;
      pending.current.x = (e.clientX - r.left) / r.width - 0.5;
      pending.current.y = (e.clientY - r.top) / r.height - 0.5;
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        mx.set(pending.current.x);
        my.set(pending.current.y);
        rafRef.current = 0;
      });
    },
    [mx, my],
  );

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={onMove}
      className="relative min-h-screen overflow-hidden bg-[var(--color-bg)]"
    >
      {/* Fondos */}
      <div className="absolute inset-0 bg-topo" />
      <div className="absolute inset-0 bg-surcos opacity-60" />
      <m.div style={{ x: tx2, y: ty2 }} className="blob -top-32 -right-32 w-[60vw] max-w-[520px] aspect-square bg-[var(--color-leaf)] opacity-25" />
      <m.div style={{ x: tx1, y: ty1 }} className="blob -bottom-40 -left-40 w-[80vw] max-w-[640px] aspect-square bg-[var(--color-lime)] opacity-25" />

      {/* Nav */}
      <header className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-6 sm:pt-7 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-leaf-2)] grid place-items-center text-[var(--color-lime)] shadow-[var(--shadow-soft)]">
            <Leaf className="w-4 h-4" />
          </div>
          <div className="leading-tight">
            <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink)]/60">Investigación</div>
            <div className="text-sm font-semibold">Fertilización en Siembra</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[10px] sm:text-xs text-[var(--color-ink)]/65 font-mono-num">
          <span className="w-2 h-2 rounded-full bg-[var(--color-leaf)] anim-pulse-ring" />
          <span className="hidden sm:inline">Encuesta abierta · campaña 2026</span>
          <span className="sm:hidden">EN VIVO</span>
        </div>
      </header>

      {/* Eyebrow code line */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mt-6 sm:mt-10 flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[var(--color-ink)]/55 font-mono-num">
        <span>RPRT/2026.01</span>
        <span className="flex-1 ruler-x" />
        <span>v1 · ES-AR</span>
      </div>

      {/* Hero */}
      <main className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-4 sm:pt-6 lg:pt-10 pb-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7">
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--color-line)] text-[11px] sm:text-xs text-[var(--color-ink)]/70 mb-5 sm:mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-leaf)]" />
            Tu campo · tu experiencia · nuestro futuro
          </m.div>

          <h1 className="h-hero text-[42px] sm:text-[64px] lg:text-[82px] text-balance">
            <m.span
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="block"
            >
              Diseñemos
            </m.span>
            <m.span
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.13 }}
              className="block"
            >
              el futuro de la
            </m.span>
            <span className="block relative isolate">
              <m.span
                aria-hidden
                className="absolute left-0 right-0 bottom-1 sm:bottom-2 h-[10px] sm:h-[14px] rounded-full bg-[var(--color-lime)]"
                style={{ transformOrigin: "left", zIndex: 0 }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.75, delay: 0.35 }}
              />
              <m.span
                key={wordIdx}
                initial={{ y: 44, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -44, opacity: 0 }}
                transition={{ type: "spring", stiffness: 90, damping: 14 }}
                className="relative inline-block text-[var(--color-leaf)] gpu"
                style={{ zIndex: 1 }}
              >
                {ROTATE_WORDS[wordIdx]}
              </m.span>
            </span>
            <m.span
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="block"
            >
              en siembra.
            </m.span>
          </h1>

          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-6 max-w-xl text-[var(--color-ink)]/70 text-base sm:text-lg text-pretty"
          >
            Tu experiencia en el campo nos ayuda a crear soluciones más
            eficientes, simples y hechas para vos.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3"
          >
            <button onClick={next} className="btn-primary text-base group w-full sm:w-auto justify-center">
              COMENZAR
              <span className="grid place-items-center w-7 h-7 rounded-full bg-[var(--color-lime)] text-[var(--color-ink)] transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
            <div className="text-[11px] sm:text-xs text-[var(--color-ink)]/60">
              <span className="font-semibold text-[var(--color-ink)]">5 pasos</span> · respuestas anónimas · sin datos personales
            </div>
          </m.div>

          {/* Live counter row - solo desktop, detalle pro */}
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="hidden sm:flex mt-10 items-stretch gap-0 divide-x divide-[var(--color-line)] border-y border-[var(--color-line)] py-3"
          >
            <MiniMetric value="127" label="Productores participando" />
            <MiniMetric value="68%" label="Usa fert. líquida" />
            <MiniMetric value="31%" label="Tuvo taponamiento" />
            <MiniMetric value="5" label="Provincias clave" />
          </m.div>
        </div>

        {/* Lado derecho: panel tipo dashboard */}
        <m.div
          style={{ x: tx1, y: ty1 }}
          className="lg:col-span-5 relative gpu"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative card p-4 sm:p-6 grain overflow-hidden"
          >
            {/* header del panel */}
            <div className="flex items-center justify-between mb-3 text-[10px] uppercase tracking-[0.22em] font-mono-num">
              <div className="flex items-center gap-2 text-[var(--color-ink)]/55">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-leaf)] anim-pulse-ring" />
                AIR DRILL · SIM
              </div>
              <div className="flex items-center gap-1 text-[var(--color-leaf-2)]">
                <Radio className="w-3 h-3" />
                LIVE
              </div>
            </div>
            <div className="ruler-x mb-2 opacity-50" />

            <div className="relative mt-2">
              <SembradoraSVG className="w-full h-auto" />
              {/* hotspots sobre la sembradora */}
              <div className="absolute inset-0 pointer-events-none">
                <Hotspot top="55%" left="40%" label="Tolva" />
                <Hotspot top="78%" left="50%" label="Surcadores" />
                <Hotspot top="80%" left="80%" label="Trocha" />
              </div>
            </div>

            {/* tira inferior con telemetría falsa */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-[10px] font-mono-num">
              {[
                { k: "FLOW", v: "12.4 L/m", tone: "leaf" },
                { k: "PRES.", v: "2.6 bar", tone: "leaf" },
                { k: "TROCHA", v: "21 cm", tone: "lime" },
              ].map((t) => (
                <div
                  key={t.k}
                  className="rounded-lg bg-[var(--color-bg-2)]/70 px-2.5 py-2 flex items-center justify-between"
                >
                  <span className="text-[var(--color-ink)]/55">{t.k}</span>
                  <span className={`font-semibold ${t.tone === "lime" ? "text-[var(--color-leaf-2)]" : ""}`}>
                    {t.v}
                  </span>
                </div>
              ))}
            </div>
          </m.div>

          {/* badge flotante */}
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            className="absolute -bottom-5 -left-2 sm:-left-4 card px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-full bg-[var(--color-leaf-2)] text-[var(--color-lime)] grid place-items-center text-xs font-bold font-mono-num">68%</div>
            <div className="text-[11px] sm:text-xs leading-tight">
              <div className="font-semibold">usa fertilización líquida</div>
              <div className="text-[var(--color-ink)]/50">según relevamiento previo</div>
            </div>
          </m.div>
        </m.div>
      </main>

      {/* Stats inferior */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-8 sm:pb-10">
        <div className="card grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-[var(--color-line)] overflow-hidden">
          {STATS.map((s, i) => {
            const Icon = s.icon;
            return (
              <m.div
                key={s.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 + i * 0.07, duration: 0.45 }}
                className="p-4 sm:p-5 flex items-start gap-3 border-[var(--color-line)] [&:nth-child(-n+2)]:border-b [&:nth-child(odd)]:border-r lg:[&:nth-child(-n+2)]:border-b-0 lg:[&:nth-child(odd)]:border-r-0"
              >
                <div className="shrink-0 w-10 h-10 rounded-xl bg-[var(--color-bg-2)] text-[var(--color-leaf-2)] grid place-items-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.14em] text-[var(--color-ink)]">{s.title}</div>
                  <div className="text-xs sm:text-sm text-[var(--color-ink)]/65 mt-0.5 text-pretty">{s.body}</div>
                </div>
              </m.div>
            );
          })}
        </div>
      </section>

      {/* Ticker */}
      <div className="relative z-10 mt-2 overflow-hidden border-y border-[var(--color-line)] bg-[var(--color-ink)] text-[var(--color-cream)]">
        <div className="anim-ticker flex gap-10 sm:gap-12 whitespace-nowrap py-3 text-xs sm:text-sm tracking-[0.18em] font-medium">
          {Array.from({ length: 2 }).flatMap((_, repeat) =>
            TICKER_ITEMS.map((t, i) => (
              <span key={`${repeat}-${i}`} className="flex items-center gap-10 sm:gap-12">
                <Leaf className="w-3.5 h-3.5 text-[var(--color-lime)]" />
                {t}
              </span>
            )),
          )}
        </div>
      </div>
    </div>
  );
}

function Hotspot({ top, left, label }) {
  return (
    <div className="absolute" style={{ top, left }}>
      <div className="relative -translate-x-1/2 -translate-y-1/2">
        <span className="block w-2.5 h-2.5 rounded-full bg-[var(--color-leaf)] anim-pulse-ring" />
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink)]/60 whitespace-nowrap font-mono-num">
          {label}
        </span>
      </div>
    </div>
  );
}

function MiniMetric({ value, label }) {
  return (
    <div className="flex-1 px-3 first:pl-0 last:pr-0">
      <div className="text-xl sm:text-2xl font-bold font-mono-num leading-none text-[var(--color-ink)]">{value}</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink)]/55">{label}</div>
    </div>
  );
}
