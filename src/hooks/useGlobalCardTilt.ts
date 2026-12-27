import { useEffect } from "react";

const TILT_SELECTOR = [
  ".glance-card",
  ".ai-workflow-box",
  ".discipline-card",
  ".project-card",
  ".demo-tile",
  ".cert-card",
  ".club-card",
  ".accuracy-card",
  ".inspector-card",
  ".learning-list li",
].join(", ");

/**
 * Weighted, luxury-damped 3D cursor tilt with cached bounding rects.
 * - Zero getBoundingClientRect() layout thrash on every pointermove tick.
 * - Smooth lerp damping gives cards machined, anodized weight.
 * - Subtle ±2.2° / ±3.5° angles feel refined and premium rather than bouncy.
 */
export function useGlobalCardTilt() {
  useEffect(() => {
    const canHover =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || prefersReduced) return;

    let activeCard: HTMLElement | null = null;
    let activeRect: DOMRect | null = null;
    let rafId = 0;

    let targetRX = 0;
    let targetRY = 0;
    let targetLift = 0;
    let curRX = 0;
    let curRY = 0;
    let curLift = 0;

    const clearInline = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.transform = "";
      el.classList.remove("is-tilting");
    };

    const tick = () => {
      if (!activeCard) {
        rafId = 0;
        return;
      }

      const dRX = targetRX - curRX;
      const dRY = targetRY - curRY;
      const dL = targetLift - curLift;

      curRX += dRX * 0.2;
      curRY += dRY * 0.2;
      curLift += dL * 0.2;

      activeCard.style.transform = `perspective(1000px) rotateX(${curRX.toFixed(2)}deg) rotateY(${curRY.toFixed(2)}deg) translate3d(0, ${curLift.toFixed(2)}px, 0)`;

      if (Math.abs(dRX) < 0.03 && Math.abs(dRY) < 0.03 && Math.abs(dL) < 0.05) {
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest(TILT_SELECTOR) as HTMLElement | null;
      if (card?.closest(".modal-backdrop, .studio-drawer")) return;

      if (card !== activeCard) {
        clearInline(activeCard);
        activeCard = card;
        curRX = 0;
        curRY = 0;
        curLift = 0;
        if (activeCard) {
          activeRect = activeCard.getBoundingClientRect();
          activeCard.classList.add("is-tilting");
        } else {
          activeRect = null;
        }
      }

      if (!activeCard || !activeRect || activeRect.width === 0 || activeRect.height === 0) {
        return;
      }

      const x = Math.min(1, Math.max(0, (e.clientX - activeRect.left) / activeRect.width));
      const y = Math.min(1, Math.max(0, (e.clientY - activeRect.top) / activeRect.height));
      const maxAngle = activeRect.width > 420 ? 2.2 : 3.5;

      targetRY = (x - 0.5) * maxAngle * 2;
      targetRX = (0.5 - y) * maxAngle * 2;
      targetLift = -3;

      activeCard.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      activeCard.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const release = () => {
      if (activeCard) {
        clearInline(activeCard);
        activeCard = null;
        activeRect = null;
      }
      targetRX = 0;
      targetRY = 0;
      targetLift = 0;
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", release);
    window.addEventListener("scroll", release, { passive: true });
    window.addEventListener("resize", release, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      clearInline(activeCard);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", release);
      window.removeEventListener("scroll", release);
      window.removeEventListener("resize", release);
    };
  }, []);
}
