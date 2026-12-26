import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lightweight, silky 60/120fps scroll-linked reveal animations:
 * - Sections never get folded/clipped half-upward or half-downward on tall pages
 *   (no exit-fold on Skills/Credentials!).
 * - Once a section enters the viewport, its subtle GPU-composited `transform + opacity`
 *   settles to completely flat `translate3d(0,0,0) scale(1) opacity(1)` so every single
 *   card, heading, and certificate reads razor-sharp and full-height.
 * - Fully disabled under prefers-reduced-motion: reduce.
 */
export function useScroll3D(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const mm = gsap.matchMedia();
    let mounted = true;

    const setupTriggers = (shiftY: number, scaleMin: number) => {
      // Subtle one-way GPU card lifts inside grids (never hides or clips whole tall sections!)
      const popGroups = [
        { container: ".glance-grid", items: ".glance-card" },
        { container: ".projects-grid", items: ".project-card" },
        { container: ".project-demos-grid", items: ".demo-tile" },
        { container: ".disciplines-grid", items: ".discipline-card" },
        { container: ".certs-grid--3col", items: ".cert-card" },
        { container: ".timeline-list", items: ".timeline-item" },
      ];

      popGroups.forEach(({ container, items }) => {
        const containerEl = document.querySelector<HTMLElement>(container);
        if (!containerEl) return;
        const els = gsap.utils.toArray<HTMLElement>(items, containerEl);
        if (els.length === 0) return;

        // Clear any leftover inline props
        gsap.set(els, { clearProps: "transform,opacity" });

        ScrollTrigger.create({
          trigger: containerEl,
          start: "top 92%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              els,
              { y: shiftY, scale: scaleMin, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.46,
                stagger: 0.045,
                ease: "power3.out",
                clearProps: "transform,opacity,willChange",
              }
            );
          },
        });
      });

      ScrollTrigger.refresh();
    };

    // Deterministic, zero-lag passive scroll listener for the hero departure so
    // the globe, flanking text, and bottom Social/SUMMARY pills ALWAYS exit cleanly
    // together on fast flicks, wheel scrolls, or instant jumps (never stuck mid-fade).
    let heroRaf = 0;
    const applyHeroScroll = () => {
      heroRaf = 0;
      const heroStage = document.querySelector<HTMLElement>("#home");
      if (!heroStage) return;
      const heroGlobe = heroStage.querySelector<HTMLElement>(".hero-centerpiece");
      const heroFlanks = heroStage.querySelector<HTMLElement>(".hero-flanks");
      const heroRails = heroStage.querySelector<HTMLElement>(".hero-rails");
      const h = Math.max(480, heroStage.offsetHeight || window.innerHeight);
      const y = window.scrollY;

      const pRails = Math.min(1, Math.max(0, y / (h * 0.42)));
      const pFlanks = Math.min(1, Math.max(0, y / (h * 0.58)));
      const pGlobe = Math.min(1, Math.max(0, y / (h * 0.78)));

      if (heroRails) {
        heroRails.style.opacity = (1 - pRails).toFixed(3);
        heroRails.style.transform = `translate3d(0, ${(-34 * pRails).toFixed(2)}px, 0)`;
        heroRails.style.visibility = pRails >= 0.99 ? "hidden" : "visible";
      }
      if (heroFlanks) {
        heroFlanks.style.opacity = (1 - pFlanks).toFixed(3);
        heroFlanks.style.transform = `translate3d(0, ${(-26 * pFlanks).toFixed(2)}px, 0)`;
        heroFlanks.style.visibility = pFlanks >= 0.99 ? "hidden" : "visible";
      }
      if (heroGlobe) {
        heroGlobe.style.opacity = (1 - 0.78 * pGlobe).toFixed(3);
        heroGlobe.style.transform = `translate3d(0, ${(-36 * pGlobe).toFixed(2)}px, 0) scale(${(1 - 0.12 * pGlobe).toFixed(3)})`;
      }
    };

    const onHeroScroll = () => {
      if (document.documentElement.dataset.intro !== "done" && window.scrollY < 4) return;
      if (!heroRaf) heroRaf = requestAnimationFrame(applyHeroScroll);
    };

    // Defer setup until after the ~1.0s opening choreography completes
    const initTimer = window.setTimeout(() => {
      if (!mounted) return;
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          setupTriggers(22, 0.975);
        }
      );
      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          setupTriggers(14, 0.985);
        }
      );
      const prefersReduced =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReduced) {
        applyHeroScroll();
        window.addEventListener("scroll", onHeroScroll, { passive: true });
      }
    }, 1180);

    return () => {
      mounted = false;
      window.clearTimeout(initTimer);
      cancelAnimationFrame(heroRaf);
      window.removeEventListener("scroll", onHeroScroll);
      const heroStage = document.querySelector<HTMLElement>("#home");
      if (heroStage) {
        heroStage
          .querySelectorAll<HTMLElement>(".hero-centerpiece, .hero-flanks, .hero-rails")
          .forEach((el) => {
            el.style.opacity = "";
            el.style.transform = "";
            el.style.visibility = "";
          });
      }
      mm.revert();
    };
  }, [enabled]);
}
