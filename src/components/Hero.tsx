import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  X,
} from "lucide-react";
import { usePortfolioEditor } from "../context/PortfolioEditorContext";
import { useFocusTrap } from "../hooks/useFocusTrap";
import LightBeamPill, { LightBeamButton } from "./LightBeamPill";
import "./Hero.css";

const CyberGlobe = lazy(() => import("./CyberGlobe"));

const Hero = () => {
  const { state, editMode, openEditorTab } = usePortfolioEditor();
  const [roleIndex, setRoleIndex] = useState(0);
  const [hasRotated, setHasRotated] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [projectsPulse, setProjectsPulse] = useState(false);
  const [cvDownloaded, setCvDownloaded] = useState(false);
  const [mountGlobe, setMountGlobe] = useState(false);
  const cvTimerRef = useRef<number | null>(null);
  const summaryDialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeSummary = useCallback(() => setSummaryOpen(false), []);

  // Defer heavy Three.js globe chunk until after initial Hero paint settles
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setMountGlobe(true), { timeout: 350 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setMountGlobe(true), 120);
    return () => window.clearTimeout(timer);
  }, []);
  const [scanActive, setScanActive] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  // Single unified intro clock: wait until React + WebGL first frame paint before starting animations
  useEffect(() => {
    const root = document.documentElement;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      root.dataset.intro = "done";
      setScanActive(false);
      return;
    }

    root.dataset.intro = "waiting";
    let started = false;
    let doneTimer = 0;
    let raf1 = 0;
    let raf2 = 0;

    const startIntro = () => {
      if (started) return;
      started = true;
      root.dataset.intro = "running";
      doneTimer = window.setTimeout(() => {
        root.dataset.intro = "done";
        setScanActive(false);
      }, 1150);
    };

    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(startIntro);
    });
    const safetyTimer = window.setTimeout(startIntro, 180);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(safetyTimer);
      window.clearTimeout(doneTimer);
      if (cvTimerRef.current) window.clearTimeout(cvTimerRef.current);
    };
  }, []);

  const pairs = state.hero.rolePairs.length
    ? state.hero.rolePairs
    : [{ top: "DEFENDER", bottom: "SOC & THREATS" }];

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setHasRotated(true);
      setRoleIndex((prev) => (prev + 1) % pairs.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [pairs.length]);

  useFocusTrap(summaryOpen, summaryDialogRef, closeSummary, {
    initialFocusRef: closeBtnRef,
    lockScroll: true,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(state.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${state.profile.email}`;
    }
  };

  const currentRole = pairs[roleIndex % pairs.length];

  return (
    <section
      className={`hero-stage ${editMode ? "is-editable-section" : ""}`}
      id="home"
      aria-label="Introduction"
      data-edit-label="Hero · Click to customize"
      onClick={(e) => {
        if (!editMode) return;
        if ((e.target as HTMLElement).closest("a, button")) return;
        openEditorTab("hero");
      }}
    >
      {editMode && (
        <button
          type="button"
          className="section-edit-badge"
          onClick={(e) => {
            e.stopPropagation();
            openEditorTab("hero");
          }}
        >
          Edit Hero
        </button>
      )}

      <div className="hero-orb hero-orb--top-left" aria-hidden="true" />
      <div className="hero-orb hero-orb--right" aria-hidden="true" />

      {scanActive &&
        createPortal(
          <>
            <div className="scan-load-bar" aria-hidden="true" />
            <div className="scan-shutter" aria-hidden="true">
              <div className="scan-calib-line" />
            </div>
          </>,
          document.body
        )}

      <div
        className="hero-centerpiece"
        aria-hidden="true"
        style={{
          opacity: state.style.showGlobe ? 1 : 0,
          transition: "opacity 280ms ease",
        }}
      >
        <div className="hero-center-rim" />
        <div
          style={{
            transform: `scale(${state.style.globeScale})`,
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "transform 220ms ease-out",
          }}
        >
          {state.style.showGlobe && mountGlobe ? (
            <Suspense fallback={<div className="hero-globe-fallback" aria-hidden="true" />}>
              <CyberGlobe />
            </Suspense>
          ) : (
            <div className="hero-globe-fallback" aria-hidden="true" />
          )}
        </div>
        <div className="hero-bottom-fade" />
      </div>

      <div className="hero-flanks shell">
        <div className="hero-intro hero-enter">
          <p className="hero-hello">{state.hero.greeting}</p>
          <h1 className="hero-display-name">
            {state.hero.firstName}
            <br />
            <span>{state.hero.lastName}</span>
          </h1>
          <div className="hero-cta-row">
            <a
              href="#projects"
              className={`hero-cta hero-cta--primary ${projectsPulse ? "is-squeezing" : ""}`}
              onClick={() => {
                setProjectsPulse(false);
                requestAnimationFrame(() => setProjectsPulse(true));
              }}
              onAnimationEnd={() => setProjectsPulse(false)}
            >
              <span>Explore My Projects</span>
              <ArrowDownRight size={12} aria-hidden="true" />
            </a>
            <a
              href="/cv/Aditya_Ola_Cybersecurity_CV.pdf"
              download="Aditya_Ola_Cybersecurity_CV.pdf"
              className={`hero-cta hero-cta--ghost hero-cta--cv ${cvDownloaded ? "is-downloaded" : ""}`}
              aria-label={cvDownloaded ? "CV downloaded" : "Download CV"}
              onClick={() => {
                if (cvTimerRef.current) window.clearTimeout(cvTimerRef.current);
                setCvDownloaded(true);
                cvTimerRef.current = window.setTimeout(() => {
                  setCvDownloaded(false);
                  cvTimerRef.current = null;
                }, 1750);
              }}
            >
              <span className="cv-morph-idle" aria-hidden={cvDownloaded}>
                <Download size={12} aria-hidden="true" />
                <span>Download CV</span>
              </span>
              <span className="cv-morph-check" aria-hidden={!cvDownloaded}>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        <div className="hero-role hero-enter hero-enter--delay">
          <p className="hero-role-kicker">{state.hero.roleKicker}</p>
          <div className="hero-role-stack" aria-live="polite">
            <div
              key={roleIndex % pairs.length}
              className={`hero-role-frame ${hasRotated ? "is-rotating" : ""}`}
            >
              <span className="hero-role-top">{currentRole.top}</span>
              <span className="hero-role-bottom">{currentRole.bottom}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom edge rails — both selected pills with rotating LightBeam border */}
      <div className="hero-rails shell">
        <LightBeamPill className="hero-social-beam" ariaLabel="Social links">
          <a
            href={state.profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="rail-icon-link"
          >
            <Github size={20} strokeWidth={1.8} />
          </a>
          <a
            href={state.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="rail-icon-link"
          >
            <Linkedin size={20} strokeWidth={1.8} />
          </a>
          <a
            href={`mailto:${state.profile.email}`}
            aria-label={`Send email to ${state.profile.name}`}
            className="rail-icon-link"
          >
            <Mail size={20} strokeWidth={1.8} />
          </a>
        </LightBeamPill>

        <LightBeamButton
          className="hero-summary-beam"
          onClick={() => setSummaryOpen(true)}
          aria-haspopup="dialog"
        >
          <span className="summary-label-track">
            <span>{state.hero.summaryBtnLabel}</span>
            <span aria-hidden="true">{state.hero.summaryBtnLabel}</span>
          </span>
          <FileText size={18} strokeWidth={1.8} aria-hidden="true" />
        </LightBeamButton>
      </div>

      {summaryOpen &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="summary-modal-title"
            onClick={() => setSummaryOpen(false)}
          >
            <div
              ref={summaryDialogRef}
              className="modal-panel summary-modal glass-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <span className="status-pill status-pill--info">
                    <span className="status-pill-dot" aria-hidden="true" />
                    Portfolio Overview
                  </span>
                  <h3 id="summary-modal-title">{state.profile.name}</h3>
                  <p className="modal-subtitle">
                    {state.profile.tagline} · {state.profile.location}
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="modal-close"
                  aria-label="Close summary"
                  onClick={() => setSummaryOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="modal-scroll">
                <div className="modal-section">
                  <h4>Profile</h4>
                  <p>{state.profile.summary}</p>
                </div>

                <div className="summary-stats-row">
                  <div>
                    <span>Profile</span>
                    <strong>B.Tech CS &amp; IT · {state.profile.focusWindow}</strong>
                  </div>
                  <div>
                    <span>Projects</span>
                    <strong>{state.projects.items.length} Featured</strong>
                  </div>
                  <div>
                    <span>Credentials</span>
                    <strong>{state.credentials.certifications.length} Documents</strong>
                  </div>
                  <div>
                    <span>Live Demos</span>
                    <strong>2 Deployed Apps</strong>
                  </div>
                </div>

                <div className="modal-section">
                  <h4>Featured Projects ({state.projects.items.length})</h4>
                  <ul>
                    {state.projects.items.map((p) => (
                      <li key={p.id}>
                        <strong>{p.title}</strong> — {p.badge}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-section">
                  <h4>
                    Certificates &amp; Recognitions ({state.credentials.certifications.length})
                  </h4>
                  <ul>
                    {state.credentials.certifications.map((c) => (
                      <li key={c.name}>
                        <strong>{c.name}</strong> — {c.group}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-section modal-callout">
                  <h4>Accuracy Note</h4>
                  <p>{state.profile.transparencyNote}</p>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-primary btn-compact"
                  onClick={handleCopy}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Email Copied" : "Copy Email"}
                </button>
                <a
                  href="/cv/Aditya_Ola_Cybersecurity_CV.pdf"
                  download="Aditya_Ola_Cybersecurity_CV.pdf"
                  className="btn btn-ghost btn-compact"
                >
                  <Download size={14} aria-hidden="true" />
                  Download CV
                </a>
                <a
                  href={state.profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-compact"
                >
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={state.profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-compact"
                >
                  LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Hero;
