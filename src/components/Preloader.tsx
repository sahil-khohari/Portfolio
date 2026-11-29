import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const BOOT_SESSION_KEY = "sk_boot_seen";

const BOOT_LINES = [
  "[OK] Initializing Cyber-Mesh Canvas...",
  "[OK] Loading AI/ML & Security Modules...",
  "[OK] Mounting Portfolio Interface...",
] as const;

function shouldShowPreloader(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(BOOT_SESSION_KEY) !== "1";
  } catch {
    return false;
  }
}

export function Preloader() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isVisible, setIsVisible] = useState<boolean>(() =>
    shouldShowPreloader(),
  );
  const [progress, setProgress] = useState(0);
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    if (!isVisible || prefersReducedMotion) return undefined;

    try {
      window.sessionStorage.setItem(BOOT_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted environments
    }

    const startTime = performance.now();
    const durationMs = 1150;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextProgress = Math.round(eased * 100);

      setProgress(nextProgress);
      if (ratio >= 0.35) setVisibleLines(2);
      if (ratio >= 0.72) setVisibleLines(3);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);

    const exitTimer = window.setTimeout(() => {
      setIsVisible(false);
    }, 1380);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
    };
  }, [isVisible, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: "-100%",
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#09090B] px-6"
        >
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur-md shadow-[0_0_50px_-15px_rgba(6,182,212,0.3)]">
            {/* Monogram Header */}
            <div className="flex items-center justify-between border-b border-white/8 pb-4 font-mono text-xs">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#06B6D4]" />
                <span className="font-semibold tracking-wider text-white">
                  SK <span className="text-zinc-500">//</span>{" "}
                  <span className="text-cyan-400">SAHIL YADAV</span>
                </span>
              </div>
              <span className="tabular-nums text-cyan-300">{progress}%</span>
            </div>

            {/* Boot Sequence Output */}
            <div className="mt-4 space-y-1.5 font-mono text-xs">
              {BOOT_LINES.slice(0, visibleLines).map((line) => (
                <p key={line} className="text-zinc-300">
                  <span className="text-emerald-400">
                    {line.slice(0, 4)}
                  </span>
                  <span>{line.slice(4)}</span>
                </p>
              ))}
            </div>

            {/* Glowing Cyan Progress Bar */}
            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full origin-left rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400 shadow-[0_0_14px_rgba(6,182,212,0.8)] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
