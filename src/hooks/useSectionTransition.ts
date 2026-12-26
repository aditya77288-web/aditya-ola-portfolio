import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SECTION_ORDER = [
  "home",
  "about",
  "skills",
  "projects",
  "labs",
  "credentials",
  "contact",
] as const;

function getHeaderBottom(): number {
  const headerInner = document.querySelector<HTMLElement>(".site-header-inner");
  if (headerInner) {
    return headerInner.getBoundingClientRect().bottom;
  }
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--header-h")
    .trim();
  const parsed = parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 82;
}

function getSectionIndex(id: string): number {
  const idx = SECTION_ORDER.indexOf(id as (typeof SECTION_ORDER)[number]);
  return idx === -1 ? 0 : idx;
}

function getCurrentSectionId(): string {
  const line = window.scrollY + getHeaderBottom() + window.innerHeight * 0.2;
  let current: string = SECTION_ORDER[0];
  for (const id of SECTION_ORDER) {
    const el = document.getElementById(id);
    if (!el) continue;
    const absTop = el.getBoundingClientRect().top + window.scrollY;
    if (absTop <= line) current = id;
  }
  return current;
}

/**
 * Computes exact viewport-aligned scroll target so every section's actual title/content
 * lands cleanly right below the floating navbar — never hidden behind it and never
 * split half-upward/half-downward (even when sections have generous vertical padding).
 */
function getTargetScrollTop(id: string): number {
  if (id === "home") return 0;
  const el = document.getElementById(id);
  if (!el) return 0;

  const headerBottom = getHeaderBottom();
  const desiredGap = 24;
  // Aim directly at the section's first real visual block (.shell) so tall top padding
  // never leaves the section heading pushed halfway down the screen.
  const shell = el.querySelector<HTMLElement>(".shell");
  const anchor = shell ?? el;

  // Measure using getBoundingClientRect + current scrollY (immune to offsetParent bugs)
  // while accounting for any temporary vertical padding inside the section.
  const absTop = anchor.getBoundingClientRect().top + window.scrollY;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  return Math.max(0, Math.min(maxScroll, Math.round(absTop - headerBottom - desiredGap)));
}

/**
 * Ultra-smooth, zero-lag section navigation:
 * - Never transforms the entire 7,000px page wrapper (eliminates GPU texture thrash!).
 * - Lands every section's heading crisply right below the floating navbar.
 * - Uses a fast, GPU-only `translate3d + opacity` settle solely on the target section
 *   paired with a subtle cyan horizon pulse.
 * - Preserves native wheel scrolling, browser back/forward history, and reduced motion.
 */
export function useSectionTransition(
  _stageRef: RefObject<HTMLDivElement | null>,
  horizonRef: RefObject<HTMLDivElement | null>
) {
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);
  const horizonTlRef = useRef<gsap.core.Timeline | null>(null);
  const currentIdRef = useRef<string>("home");

  useEffect(() => {
    currentIdRef.current = window.location.hash.slice(1) || getCurrentSectionId();

    const prefersReducedMotion = () =>
      Boolean(
        window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );

    const stopActive = () => {
      if (activeTweenRef.current) {
        activeTweenRef.current.kill();
        activeTweenRef.current = null;
      }
      if (horizonTlRef.current) {
        horizonTlRef.current.kill();
        horizonTlRef.current = null;
      }
      if (horizonRef.current) {
        gsap.set(horizonRef.current, { clearProps: "opacity,transform" });
      }
    };

    const navigateTo = (targetId: string, pushHistory: boolean) => {
      const targetEl = document.getElementById(targetId);
      if (!targetEl && targetId !== "home") return;

      const fromIdx = getSectionIndex(currentIdRef.current || getCurrentSectionId());
      const toIdx = getSectionIndex(targetId);
      currentIdRef.current = targetId;

      const nextHash = `#${targetId}`;
      if (pushHistory && window.location.hash !== nextHash) {
        window.history.pushState({ sectionId: targetId }, "", nextHash);
      }

      stopActive();
      document.body.style.overflow = "";

      // Ensure target section's inner .shell is completely clear of any prior ScrollTrigger transform
      const targetShell = targetEl?.querySelector<HTMLElement>(".shell") ?? null;
      if (targetShell) {
        gsap.killTweensOf(targetShell);
        gsap.set(targetShell, { clearProps: "transform,opacity,willChange" });
      }

      const targetTop = getTargetScrollTop(targetId);

      if (prefersReducedMotion() || document.documentElement.dataset.jump3d === "off") {
        window.scrollTo({ top: targetTop, behavior: "auto" });
        ScrollTrigger.refresh();
        return;
      }

      const direction = toIdx >= fromIdx ? 1 : -1;

      // Scroll crisply with a lightweight native-smooth instant landing (zero 7000px texture lag!)
      window.scrollTo({ top: targetTop, behavior: "auto" });

      // Subtle GPU-only horizon pulse
      if (horizonRef.current) {
        horizonTlRef.current = gsap
          .timeline({
            onComplete: () => {
              if (horizonRef.current) {
                gsap.set(horizonRef.current, { clearProps: "opacity,transform" });
              }
              horizonTlRef.current = null;
            },
          })
          .fromTo(
            horizonRef.current,
            { opacity: 0, scaleX: 0.3, y: direction > 0 ? "6vh" : "-6vh" },
            { opacity: 0.72, scaleX: 1, y: "0vh", duration: 0.16, ease: "power2.out" }
          )
          .to(horizonRef.current, {
            opacity: 0,
            scaleX: 1.08,
            duration: 0.24,
            ease: "power2.inOut",
          });
      }

      // Silky 420ms GPU-only settle ONLY on the arriving section's .shell (zero clip, ends 100% flat)
      if (targetShell) {
        gsap.set(targetShell, { willChange: "transform, opacity" });
        activeTweenRef.current = gsap.fromTo(
          targetShell,
          {
            y: direction * 22,
            opacity: 0.28,
            scale: 0.985,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.42,
            ease: "power3.out",
            onComplete: () => {
              gsap.set(targetShell, { clearProps: "transform,opacity,willChange" });
              activeTweenRef.current = null;
              ScrollTrigger.refresh();
            },
            onInterrupt: () => {
              gsap.set(targetShell, { clearProps: "transform,opacity,willChange" });
              activeTweenRef.current = null;
            },
          }
        );
      } else {
        ScrollTrigger.refresh();
      }
    };

    const handleDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const sectionId = href.slice(1);
      if (!document.getElementById(sectionId) && sectionId !== "home") return;

      e.preventDefault();
      navigateTo(sectionId, true);
    };

    const handlePopState = () => {
      const hashId = window.location.hash.slice(1) || "home";
      navigateTo(hashId, false);
    };

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        currentIdRef.current = getCurrentSectionId();
        ticking = false;
      });
    };

    document.addEventListener("click", handleDocumentClick);
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.removeEventListener("click", handleDocumentClick);
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("scroll", handleScroll);
      stopActive();
    };
  }, [horizonRef]);
}
