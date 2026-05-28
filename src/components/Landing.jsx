import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BarChart3, Clock, Leaf, ShieldCheck, Users } from "lucide-react";
import SembradoraSVG from "./SembradoraSVG";
import { useSurvey } from "../context/SurveyContext";

const ROTATE_WORDS = ["FERTILIZACIÓN", "SIEMBRA", "PRODUCCIÓN", "EFICIENCIA"];

const STATS = [
  { icon: Users, title: "EXPERIENCIA REAL", body: "Tu opinión genera cambios reales." },
  { icon: Clock, title: "TOMA 3 MINUTOS", body: "Es rápido, simple e interactivo." },
  { icon: BarChart3, title: "RESULTADOS EN VIVO", body: "Vas a ver cómo otros productores piensan." },
  { icon: ShieldCheck, title: "SUMÁ TU VOZ", body: "Cada respuesta cuenta." },
];

export default function Landing() {
  const { next } = useSurvey();
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setWordIdx((i) => (i + 1) % ROTATE_WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);

  // Parallax sutil con mouse
  const containerRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 14 });
  const sy = useSpring(my, { stiffness: 60, damping: 14 });
  const tx1 = useTransform(sx, (v) => v * 18);
  const ty1 = useTransform(sy, (v) => v * 18);
  const tx2 = useTransform(sx, (v) => v * -8);
  const ty2 = useTransform(sy, (v) => v * -8);

  const onMove = (e) => {
    const r = containerRef.current?.getBoundingClientRect();
    if (!r) return;
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    mx.set(x);
    my.set(y);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={onMove}
      className="relative min-h-screen overflow-hidden bg-[var(--color-bg)]"
    >
      {/* Fondos */}
      <div className="absolute inset-0 bg-topo" />
      <div className="absolute inset-0 bg-surcos opacity-60" />
      <motion.div
        style={{ x: tx2, y: ty2 }}
        className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[var(--color-leaf)] opacity-20 blur-3xl"
      />
      <motion.div
        style={{ x: tx1, y: ty1 }}
        className="absolute -bottom-40 -left-40 w-[640px] h-[640px] rounded-full bg-[var(--color-lime)] opacity-25 blur-3xl"
      />

      {/* Nav superior */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-7 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-leaf-2)] grid place-items-center text-[var(--color-lime)] shadow-[var(--shadow-soft)]">
            <Leaf className="w-4 h-4" />
          </div>
          <div className="leading-tight">
            <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink)]/60">Investigación</div>
            <div className="text-sm font-semibold">Fertilización en Siembra</div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs text-[var(--color-ink)]/60">
          <span className="w-2 h-2 rounded-full bg-[var(--color-leaf)] anim-pulse-ring" />
          Encuesta abierta · campaña 2026
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-10 lg:pt-16 pb-12 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--color-line)] text-xs text-[var(--color-ink)]/70 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-leaf)]" />
            Tu campo · tu experiencia · nuestro futuro
          </motion.div>

          <h1 className="h-hero text-[44px] sm:text-[60px] lg:text-[78px] text-balance">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="block"
            >
              Diseñemos
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="block"
            >
              el futuro de la
            </motion.span>
            <span className="block relative">
              <motion.span
                key={wordIdx}
                initial={{ y: 50, opacity: 0, rotateX: -40 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                exit={{ y: -50, opacity: 0 }}
                transition={{ type: "spring", stiffness: 80, damping: 14 }}
                className="inline-block text-[var(--color-leaf)]"
                style={{ transformOrigin: "50% 80%" }}
              >
                {ROTATE_WORDS[wordIdx]}
              </motion.span>
              <motion.span
                aria-hidden
                className="absolute left-0 right-0 -bottom-2 h-[10px] rounded-full bg-[var(--color-lime)] -z-10"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                style={{ transformOrigin: "left" }}
              />
            </span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="block"
            >
              en siembra.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 max-w-xl text-[var(--color-ink)]/70 text-lg text-pretty"
          >
            Tu experiencia en el campo nos ayuda a crear soluciones más
            eficientes, simples y hechas para vos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button onClick={next} className="btn-primary text-base group">
              COMENZAR
              <span className="grid place-items-center w-7 h-7 rounded-full bg-[var(--color-lime)] text-[var(--color-ink)] transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
            <div className="text-xs text-[var(--color-ink)]/60 ml-1">
              <span className="font-semibold text-[var(--color-ink)]">5 pasos</span> · respuestas anónimas · sin datos personales
            </div>
          </motion.div>
        </div>

        {/* Lado derecho: sembradora */}
        <motion.div
          style={{ x: tx1, y: ty1 }}
          className="lg:col-span-5 relative"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative card p-6 grain overflow-hidden"
          >
            {/* etiqueta */}
            <div className="absolute top-4 left-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink)]/50">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-leaf)]" />
              Air drill · simulación visual
            </div>
            <div className="absolute top-4 right-4 text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink)]/50">
              live
            </div>

            <SembradoraSVG className="w-full h-auto mt-4" />

            {/* dots de interés sobre la sembradora */}
            <div className="absolute inset-0 pointer-events-none">
              <Hotspot top="42%" left="28%" label="Tolva" />
              <Hotspot top="64%" left="50%" label="Surcadores" />
              <Hotspot top="78%" left="78%" label="Trocha" />
            </div>
          </motion.div>

          {/* mini-stat flotante */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="absolute -bottom-6 -left-2 card px-4 py-3 flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-full bg-[var(--color-leaf-2)] text-[var(--color-lime)] grid place-items-center text-xs font-bold">68%</div>
            <div className="text-xs leading-tight">
              <div className="font-semibold">usa fertilización líquida</div>
              <div className="text-[var(--color-ink)]/50">según relevamiento previo</div>
            </div>
          </motion.div>
        </motion.div>
      </main>

      {/* Stats inferior */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-10">
        <div className="card grid grid-cols-2 lg:grid-cols-4 divide-x divide-[var(--color-line)] overflow-hidden">
          {STATS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.08, duration: 0.5 }}
                className="p-5 flex items-start gap-3"
              >
                <div className="shrink-0 w-10 h-10 rounded-xl bg-[var(--color-bg-2)] text-[var(--color-leaf-2)] grid place-items-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-[0.14em] text-[var(--color-ink)]">{s.title}</div>
                  <div className="text-sm text-[var(--color-ink)]/65 mt-0.5">{s.body}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Ticker */}
      <div className="relative z-10 mt-2 overflow-hidden border-y border-[var(--color-line)] bg-[var(--color-ink)] text-[var(--color-cream)]">
        <div className="anim-ticker flex gap-12 whitespace-nowrap py-3 text-sm tracking-wider">
          {Array.from({ length: 2 }).flatMap((_, repeat) =>
            [
              "TU CAMPO",
              "TU EXPERIENCIA",
              "NUESTRO FUTURO",
              "FERTILIZACIÓN INTELIGENTE",
              "DATOS DEL PRODUCTOR",
              "INVESTIGACIÓN ABIERTA",
            ].map((t, i) => (
              <span key={`${repeat}-${i}`} className="flex items-center gap-12">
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
        <span className="block w-3 h-3 rounded-full bg-[var(--color-leaf)] anim-pulse-ring" />
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink)]/60 whitespace-nowrap">
          {label}
        </span>
      </div>
    </div>
  );
}
