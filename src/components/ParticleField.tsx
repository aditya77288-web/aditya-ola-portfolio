import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  sway: number;
}

/**
 * Lightweight fixed 2D canvas particle field floating softly across every page
 * and section (platinum snow in Matte Black dark mode, soft slate motes in light mode).
 * Zero DOM overhead, zero blur filters, pauses when tab is hidden, respects reduced motion.
 */
const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 36 : 64;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.14,
      vy: 0.18 + Math.random() * 0.42,
      alpha: 0.22 + Math.random() * 0.52,
      phase: Math.random() * Math.PI * 2,
      sway: 0.12 + Math.random() * 0.28,
    }));

    let isLight = document.documentElement.dataset.theme === "light";
    const themeObs = new MutationObserver(() => {
      isLight = document.documentElement.dataset.theme === "light";
      if (prefersReduced) drawFrame(0);
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const rgb = isLight ? "15, 34, 58" : "244, 246, 249";
      const alphaScale = isLight ? 0.52 : 0.92;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.y += p.vy;
          p.x += p.vx + Math.sin(timeSec * 0.55 + p.phase) * p.sway * 0.35;
          if (p.y > height + 6) {
            p.y = -6;
            p.x = Math.random() * width;
          }
          if (p.x > width + 6) p.x = -6;
          if (p.x < -6) p.x = width + 6;
        }

        const twinkle = prefersReduced
          ? 1
          : 0.78 + 0.22 * Math.sin(timeSec * 1.1 + p.phase);
        ctx.fillStyle = `rgba(${rgb}, ${(p.alpha * alphaScale * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (prefersReduced) {
      drawFrame(0);
    }

    let rafId = 0;
    const start = performance.now();
    const loop = (now: number) => {
      drawFrame((now - start) * 0.001);
      if (!document.hidden && !prefersReduced) {
        rafId = requestAnimationFrame(loop);
      }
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
