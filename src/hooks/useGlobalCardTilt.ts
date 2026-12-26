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
 * Single delegated, zero-lag 3D cursor-tilt effect applied across every card box
 * on fine-pointer hover devices (skips touch, reduced-motion, and modal dialogs).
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
    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    const resetCard = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.transform = "";
      el.classList.remove("is-tilting");
    };

    const applyTilt = () => {
      rafId = 0;
      if (!activeCard) return;
      const rect = activeCard.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = Math.min(1, Math.max(0, (lastX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (lastY - rect.top) / rect.height));
      const maxAngle = rect.width > 420 ? 3.5 : 5.2;
      const rotateY = (x - 0.5) * maxAngle * 2;
      const rotateX = (0.5 - y) * maxAngle * 2;

      activeCard.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      activeCard.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      activeCard.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    };

    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest(TILT_SELECTOR) as HTMLElement | null;
      if (card?.closest(".modal-backdrop, .studio-drawer")) return;

      if (card !== activeCard) {
        resetCard(activeCard);
        activeCard = card;
        if (activeCard) {
          activeCard.classList.add("is-tilting");
        }
      }
      if (!activeCard) return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(applyTilt);
    };

    const onWindowLeave = () => {
      resetCard(activeCard);
      activeCard = null;
    };

    const onScroll = () => {
      if (activeCard) {
        resetCard(activeCard);
        activeCard = null;
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onWindowLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      resetCard(activeCard);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onWindowLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}
