import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, [role="button"], .glass-card-interactive';

export function CustomCursor() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") {
      return undefined;
    }

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateEnabled = () => setEnabled(pointerQuery.matches);
    updateEnabled();

    pointerQuery.addEventListener("change", updateEnabled);
    return () => pointerQuery.removeEventListener("change", updateEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled || prefersReducedMotion) return undefined;

    const handlePointerMove = (event: PointerEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      setExpanded(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const handlePointerLeave = () => {
      setVisible(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave,
    );

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
    };
  }, [enabled, prefersReducedMotion, cursorX, cursorY]);

  if (!enabled || prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: expanded ? 1.55 : 1,
      }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className={`pointer-events-none fixed top-0 left-0 z-[70] -mt-4 -ml-4 h-8 w-8 rounded-full border transition-colors duration-150 ${
        expanded
          ? "border-cyan-300/75 bg-cyan-400/12 shadow-[0_0_18px_rgba(6,182,212,0.35)]"
          : "border-cyan-400/45 bg-transparent"
      }`}
    />
  );
}
