import { useEffect, type RefObject } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

/**
 * Reusable accessible dialog/drawer focus trap:
 * - Moves initial focus inside the container on open (preferring `initialFocusRef`).
 * - Wraps Tab / Shift+Tab cleanly within the active dialog.
 * - Closes on Escape via `onClose`.
 * - Locks body scrolling while open (optional) and restores focus to trigger on close.
 */
export function useFocusTrap(
  active: boolean,
  containerRef: RefObject<HTMLElement | null>,
  onClose: () => void,
  options?: {
    initialFocusRef?: RefObject<HTMLElement | null>;
    lockScroll?: boolean;
  }
) {
  useEffect(() => {
    if (!active) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = options?.lockScroll ? document.body.style.overflow : null;
    if (options?.lockScroll) {
      document.body.style.overflow = "hidden";
    }

    const focusInitial = () => {
      const preferred = options?.initialFocusRef?.current;
      if (preferred) {
        preferred.focus();
        return;
      }
      const first = containerRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      first?.focus();
    };
    const raf = requestAnimationFrame(focusInitial);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key !== "Tab" || !containerRef.current) return;
      const focusables = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!current || current === first || !containerRef.current.contains(current)) {
          e.preventDefault();
          last.focus();
        }
      } else if (!current || current === last || !containerRef.current.contains(current)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKeyDown);
      if (options?.lockScroll && prevOverflow !== null) {
        document.body.style.overflow = prevOverflow;
      }
      previouslyFocused?.focus?.();
    };
  }, [active, containerRef, onClose, options?.initialFocusRef, options?.lockScroll]);
}
