import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import "./LightBeamPill.css";

export interface LightBeamPillProps {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  /** Optional 3-color gradient beam stops; defaults to live theme accents */
  gradientColors?: [string, string, string];
  /** Rotation duration in seconds (default: 2.6s) */
  durationSec?: number;
}

export interface LightBeamButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  /** Optional 3-color gradient beam stops; defaults to live theme accents */
  gradientColors?: [string, string, string];
  /** Rotation duration in seconds (default: 2.6s) */
  durationSec?: number;
}

function makeBeamStyle(
  gradientColors?: [string, string, string],
  durationSec = 2.6
): CSSProperties {
  const c0 = gradientColors?.[0] ?? "var(--accent-electric)";
  const c1 = gradientColors?.[1] ?? "var(--accent-cyan)";
  const c2 = gradientColors?.[2] ?? "var(--accent-electric)";

  return {
    background: `conic-gradient(from var(--beam-angle), transparent 0%, ${c0} 36%, ${c1} 50%, ${c2} 58%, transparent 72%, transparent 100%)`,
    animationDuration: `${durationSec}s`,
  } as CSSProperties;
}

/**
 * LightBeamPill — rotating conic-gradient light beam wrapper (for grouped icon rails).
 */
export function LightBeamPill({
  children,
  className = "",
  ariaLabel,
  gradientColors,
  durationSec = 2.6,
}: LightBeamPillProps) {
  return (
    <div className={`light-beam-pill ${className}`} aria-label={ariaLabel}>
      <div
        className="light-beam-pill__ring"
        style={makeBeamStyle(gradientColors, durationSec)}
        aria-hidden="true"
      />
      <div className="light-beam-pill__core" aria-hidden="true" />
      <div className="light-beam-pill__shine" aria-hidden="true" />
      <div className="light-beam-pill__content">{children}</div>
    </div>
  );
}

/**
 * LightBeamButton — semantic <button> adapted from LightBeamButton with pure CSS
 * @property rotating conic-gradient border, hover radial shine, and fluid-glass core.
 */
export function LightBeamButton({
  children,
  className = "",
  gradientColors,
  durationSec = 2.6,
  type = "button",
  ...props
}: LightBeamButtonProps) {
  return (
    <button
      type={type}
      className={`light-beam-pill light-beam-button ${className}`}
      {...props}
    >
      <span
        className="light-beam-pill__ring"
        style={makeBeamStyle(gradientColors, durationSec)}
        aria-hidden="true"
      />
      <span className="light-beam-pill__core" aria-hidden="true" />
      <span className="light-beam-pill__shine" aria-hidden="true" />
      <span className="light-beam-pill__content light-beam-button__content">
        {children}
      </span>
    </button>
  );
}

export default LightBeamPill;
