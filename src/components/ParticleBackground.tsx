import { useEffect, useRef } from "react";

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: "cyan" | "violet";
  alpha: number;
}

const NODE_COLORS = {
  cyan: "6, 182, 212",
  violet: "139, 92, 246",
} as const;

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = 0;
    let nodes: ParticleNode[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const createNodes = () => {
      const area = width * height;
      const targetCount = Math.min(72, Math.max(28, Math.floor(area / 18000)));
      nodes = Array.from({ length: targetCount }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: Math.random() * 1.4 + 1.1,
        color: index % 3 === 0 ? "violet" : "cyan",
        alpha: Math.random() * 0.35 + 0.35,
      }));
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createNodes();
    };

    const drawFrame = (shouldStep: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const connectionDistance = width < 640 ? 115 : 145;
      const pointerRadius = 170;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        if (shouldStep) {
          if (pointer.active) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const distSq = dx * dx + dy * dy;

            if (distSq > 1 && distSq < pointerRadius * pointerRadius) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / pointerRadius) * 0.028;
              // Gentle attraction at medium range, subtle repulsion very close to cursor
              const direction = dist < 44 ? -1.4 : 1;
              node.vx += (dx / dist) * force * direction;
              node.vy += (dy / dist) * force * direction;
            }
          }

          // Clamp velocity for calm, controlled cyber-mesh motion
          const speed = Math.hypot(node.vx, node.vy);
          const maxSpeed = 0.75;
          if (speed > maxSpeed) {
            node.vx = (node.vx / speed) * maxSpeed;
            node.vy = (node.vy / speed) * maxSpeed;
          }

          node.vx *= 0.996;
          node.vy *= 0.996;
          if (Math.abs(node.vx) < 0.08) node.vx += (Math.random() - 0.5) * 0.02;
          if (Math.abs(node.vy) < 0.08) node.vy += (Math.random() - 0.5) * 0.02;

          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0) {
            node.x = 0;
            node.vx *= -1;
          } else if (node.x > width) {
            node.x = width;
            node.vx *= -1;
          }

          if (node.y < 0) {
            node.y = 0;
            node.vy *= -1;
          } else if (node.y > height) {
            node.y = height;
            node.vy *= -1;
          }
        }
      }

      // Draw connecting vectors
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < connectionDistance * connectionDistance) {
            const dist = Math.sqrt(distSq);
            const opacity = (1 - dist / connectionDistance) * 0.16;
            const rgb =
              a.color === "violet" || b.color === "violet"
                ? NODE_COLORS.violet
                : NODE_COLORS.cyan;

            ctx.strokeStyle = `rgba(${rgb}, ${opacity.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Cursor proximity vector glow
        if (pointer.active && !reduceMotion) {
          const pdx = pointer.x - a.x;
          const pdy = pointer.y - a.y;
          const pDistSq = pdx * pdx + pdy * pdy;

          if (pDistSq < pointerRadius * pointerRadius) {
            const pDist = Math.sqrt(pDistSq);
            const opacity = (1 - pDist / pointerRadius) * 0.34;
            const rgb = NODE_COLORS[a.color];
            ctx.strokeStyle = `rgba(${rgb}, ${opacity.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        let boost = 0;
        if (pointer.active && !reduceMotion) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointerRadius) {
            boost = (1 - dist / pointerRadius) * 0.35;
          }
        }

        const rgb = NODE_COLORS[node.color];
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, node.alpha + boost).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + boost * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!document.hidden && !reduceMotion) {
        drawFrame(true);
      }
      if (!reduceMotion) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      window.cancelAnimationFrame(animationFrameId);
      if (reduceMotion) {
        drawFrame(false);
      } else {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches;
      startLoop();
    };

    const handleResize = () => {
      resizeCanvas();
      if (reduceMotion) {
        drawFrame(false);
      }
    };

    resizeCanvas();
    startLoop();

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
