import { useEffect, useRef } from "react";

/**
 * Sitewide GPU-composited cursor spotlight.
 * - Moves exclusively via transform: translate3d() inside requestAnimationFrame.
 * - Uses smooth interpolation so the beam glides softly behind cursor movement.
 * - Stops its animation loop automatically once settled (zero idle CPU/GPU cost).
 * - Automatically disabled on touch devices and prefers-reduced-motion: reduce.
 */
const CursorSpotlight = () => {
  const layerRef = useRef<HTMLDivElement | null>(null);
  const ambientRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canHover =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || prefersReduced) return;

    const layer = layerRef.current;
    const ambient = ambientRef.current;
    const core = coreRef.current;
    if (!layer || !ambient || !core) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let curX = targetX;
    let curY = targetY;
    let rafId = 0;
    let visible = false;

    const position = (x: number, y: number) => {
      ambient.style.transform = `translate3d(${(x - 360).toFixed(1)}px, ${(y - 360).toFixed(1)}px, 0)`;
      core.style.transform = `translate3d(${(x - 130).toFixed(1)}px, ${(y - 130).toFixed(1)}px, 0)`;
    };

    const tick = () => {
      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.18;
      curY += dy * 0.18;

      if (Math.abs(dx) < 0.35 && Math.abs(dy) < 0.35) {
        curX = targetX;
        curY = targetY;
        position(curX, curY);
        rafId = 0;
        return;
      }

      position(curX, curY);
      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        curX = targetX;
        curY = targetY;
        position(curX, curY);
        layer.classList.add("is-active");
      }
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerLeave = () => {
      visible = false;
      layer.classList.remove("is-active");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
    };
  }, []);

  return (
    <div ref={layerRef} className="cursor-spotlight-layer" aria-hidden="true">
      <div ref={ambientRef} className="cursor-spotlight cursor-spotlight--ambient" />
      <div ref={coreRef} className="cursor-spotlight cursor-spotlight--core" />
    </div>
  );
};

export default CursorSpotlight;
