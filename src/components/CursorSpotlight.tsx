import { useEffect, useRef } from "react";

/**
 * Architectural GPU-composited cursor spotlight positioned cleanly behind content
 * so it illuminates the grid and backdrop without re-blurring fixed glass chrome.
 * Uses smooth weighted damping and releases will-change automatically when idle.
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
      ambient.style.transform = `translate3d(${(x - 380).toFixed(1)}px, ${(y - 380).toFixed(1)}px, 0)`;
      core.style.transform = `translate3d(${(x - 140).toFixed(1)}px, ${(y - 140).toFixed(1)}px, 0)`;
    };

    const tick = () => {
      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.14;
      curY += dy * 0.14;

      if (Math.abs(dx) < 0.4 && Math.abs(dy) < 0.4) {
        curX = targetX;
        curY = targetY;
        position(curX, curY);
        layer.classList.remove("is-moving");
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
        layer.classList.add("is-moving");
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerLeave = () => {
      visible = false;
      layer.classList.remove("is-active", "is-moving");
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
