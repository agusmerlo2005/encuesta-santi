import { motion } from "framer-motion";

export default function ProgressBar({ step, total }) {
  const pct = Math.min(100, Math.max(0, (step / total) * 100));
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-full h-2 rounded-full bg-[var(--color-bg-2)] overflow-hidden">
        <motion.div
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="absolute inset-y-0 left-0 rounded-full bg-[var(--color-leaf-2)]"
        />
        <motion.div
          initial={false}
          animate={{ left: `calc(${pct}% - 8px)` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[var(--color-lime)] border-2 border-[var(--color-leaf-2)] shadow-[var(--shadow-soft)]"
        />
      </div>
      <div className="shrink-0 text-xs font-semibold text-[var(--color-ink)]/70 tabular-nums">
        {step}/{total}
      </div>
    </div>
  );
}
