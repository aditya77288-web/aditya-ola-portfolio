import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  bucket: 0 | 1 | 2;
  phase: number;
  sway: number;
}

const DARK_BUCKETS = [
  "rgba(244, 246, 249, 0.24)",
  "rgba(244, 246, 249, 0.42)",
  "rgba(244, 246, 249, 0.62)",
];

const LIGHT_BUCKETS = [
  "rgba(15, 34, 58, 0.14)",
  "rgba(15, 34, 58, 0.24)",
  "rgba(15, 34, 58, 0.36)",
];

/**
 * Featherweight fixed 2D canvas particle field.
 * - DPR capped at 1 + batched fill buckets (zero per-frame string allocations).
 * - dt-normalized ~36fps cadence keeps drift silky-identical across 60/120/144Hz
 *   while leaving maximum GPU headroom for WebGL and scroll animations.
 * - Pauses when tab is hidden; renders static frame under reduced motion.
 */
const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();

    const count = width < 768 ? 30 : 52;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.7,
      vx: (Math.random() - 0.5) * 6,
      vy: 11 + Math.random() * 20,
      bucket: (idx % 3) as 0 | 1 | 2,
      phase: Math.random() * Math.PI * 2,
      sway: 5 + Math.random() * 9,
    }));

    let isLight = document.documentElement.dataset.theme === "light";
    const drawFrame = (timeSec: number, dtSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const palette = isLight ? LIGHT_BUCKETS : DARK_BUCKETS;

      for (let b = 0; b < 3; b++) {
        ctx.fillStyle = palette[b];
        ctx.beginPath();
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.bucket !== b) continue;
          if (!prefersReduced && dtSec > 0) {
            p.y += p.vy * dtSec;
            p.x += (p.vx + Math.sin(timeSec * 0.5 + p.phase) * p.sway) * dtSec;
            if (p.y > height + 6) {
              p.y = -6;
              p.x = Math.random() * width;
            }
            if (p.x > width + 6) p.x = -6;
            if (p.x < -6) p.x = width + 6;
          }
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    const themeObs = new MutationObserver(() => {
      isLight = document.documentElement.dataset.theme === "light";
      if (prefersReduced) drawFrame(0, 0);
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    drawFrame(0, 0);

    let rafId = 0;
    let lastDraw = performance.now();
    const minInterval = 1000 / 36;
    const start = lastDraw;

    const loop = (now: number) => {
      if (document.hidden || prefersReduced) {
        rafId = 0;
        return;
      }
      const elapsed = now - lastDraw;
      if (elapsed >= minInterval) {
        const dt = Math.min(elapsed * 0.001, 0.08);
        lastDraw = now;
        drawFrame((now - start) * 0.001, dt);
      }
      rafId = requestAnimationFrame(loop);
    };

    if (!prefersReduced) {
      rafId = requestAnimationFrame(loop);
    }

    const onVisibility = () => {
      if (prefersReduced) return;
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!rafId) {
        lastDraw = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      themeObs.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-field"
      aria-hidden="true"
    />
  );
};

export default ParticleField;
