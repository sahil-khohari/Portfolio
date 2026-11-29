import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { useRef, type PointerEvent, type ReactNode } from "react";

interface SpotlightCardProps extends Omit<HTMLMotionProps<"article">, "children"> {
  children: ReactNode;
  spotlightColor?: string;
  className?: string;
}

export function SpotlightCard({
  children,
  spotlightColor = "rgba(6, 182, 212, 0.18)",
  className = "",
  onPointerMove,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    onPointerMove?.(event);
    if (prefersReducedMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty(
      "--spot-x",
      `${event.clientX - rect.left}px`,
    );
    cardRef.current.style.setProperty(
      "--spot-y",
      `${event.clientY - rect.top}px`,
    );
  };

  return (
    <motion.article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`group glass-card relative overflow-hidden rounded-2xl transition-colors duration-300 hover:border-white/15 ${className}`}
      {...rest}
    >
      {/* Mouse-tracking interior spotlight */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.article>
  );
}
