import { useEffect, useRef } from "react";
import type { ThemeMode } from "../hooks/useTheme";
import "./DotMatrixThemeToggle.css";

interface DotPoint {
  x: number;
  y: number;
}

// Normalized dot grids inside a [-1, 1] unit circle for crisp 60fps particle morphing
// Dark state: Dot-matrix horizon dusk / twilight sun-over-waves glyph (matches reference video)
const DARK_GRID = [
  "......#......",
  "...#..#..#...",
  ".....###.....",
  "..#.##.##.#..",
  "....#####....",
  ".###########.",
  "...#######...",
  "....#####....",
  ".....###.....",
  "......#......",
];

// Light state: Dot-matrix radiant sun burst (matches reference video)
const LIGHT_GRID = [
  "......#......",
  "......#......",
  "..#...#...#..",
  "...#.....#...",
  "....#...#....",
  "###..###..###",
  "....#...#....",
  "...#.....#...",
  "..#...#...#..",
  "......#......",
  "......#......",
];

function extractDots(grid: string[]): DotPoint[] {
  const rows = grid.length;
  const cols = grid[0].length;
  const dots: DotPoint[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "#") {
        dots.push({
          x: (c / (cols - 1) - 0.5) * 1.48,
          y: (r / (rows - 1) - 0.5) * 1.42,
        });
      }
    }
  }
  return dots;
}

const DARK_DOTS = extractDots(DARK_GRID);
const LIGHT_DOTS = extractDots(LIGHT_GRID);
const MAX_DOTS = Math.max(DARK_DOTS.length, LIGHT_DOTS.length);

// Deterministic scatter offsets so every transition swirls organically like the video
const SCATTER = Array.from({ length: MAX_DOTS }, (_, i) => {
  const angle = i * 2.399963; // golden angle
  const radius = 0.28 + ((i * 37) % 100) / 145;
  return {
    dx: Math.cos(angle) * radius,
    dy: Math.sin(angle) * radius,
    phase: (i % 7) * 0.04,
  };
});

function pickColor(from: [number, number, number], to: [number, number, number], t: number) {
  const r = Math.round(from[0] + (to[0] - from[0]) * t);
  const g = Math.round(from[1] + (to[1] - from[1]) * t);
  const b = Math.round(from[2] + (to[2] - from[2]) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

interface DotMatrixThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function DotMatrixThemeToggle({
  theme,
  onToggle,
}: DotMatrixThemeToggleProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(theme === "light" ? 1 : 0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 30;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const target = theme === "light" ? 1 : 0;
    const start = progressRef.current;
    const duration = prefersReduced ? 0 : 620;
    const startTime = performance.now();

    const draw = (p: number) => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const scale = size * 0.44;

      // Brushed platinum silver dots in Dark mode -> ocean-blue/navy dots in Light mode
      const dotColor = pickColor([220, 226, 234], [19, 72, 115], p);
      // Scatter peaks right in the middle of the morph (p = 0.5)
      const scatterStrength = Math.sin(p * Math.PI);

      for (let i = 0; i < MAX_DOTS; i++) {
        const a = DARK_DOTS[i % DARK_DOTS.length];
        const b = LIGHT_DOTS[i % LIGHT_DOTS.length];
        const s = SCATTER[i];

        // Slight per-dot lag for organic liquid scatter feel
        const localT = Math.min(1, Math.max(0, p * 1.16 - s.phase));
        const eased =
          localT < 0.5
            ? 4 * localT * localT * localT
            : 1 - Math.pow(-2 * localT + 2, 3) / 2;

        const x = (a.x + (b.x - a.x) * eased + s.dx * scatterStrength) * scale + cx;
        const y = (a.y + (b.y - a.y) * eased + s.dy * scatterStrength) * scale + cy;
        const dotR = (0.98 - scatterStrength * 0.22) * (size / 30);

        ctx.beginPath();
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        if (p < 0.5) {
          ctx.shadowColor = "rgba(56, 229, 247, 0.75)";
          ctx.shadowBlur = 3.5;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }

    if (duration === 0 || Math.abs(target - start) < 0.001) {
      progressRef.current = target;
      draw(target);
      return;
    }

    const step = (now: number) => {
      const raw = Math.min(1, (now - startTime) / duration);
      // Smooth cubic ease-in-out
      const eased =
        raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      const p = start + (target - start) * eased;
      progressRef.current = p;
      draw(p);
      if (raw < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        animRef.current = null;
      }
    };

    animRef.current = requestAnimationFrame(step);

    return () => {
      if (animRef.current !== null) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
    };
  }, [theme]);

  const isLight = theme === "light";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={`Switch to ${isLight ? "dark" : "light"} theme`}
      title={`Switch to ${isLight ? "dark" : "light"} theme`}
      onClick={onToggle}
      className={`dot-toggle ${isLight ? "dot-toggle--light" : "dot-toggle--dark"}`}
    >
      <span className="dot-toggle__track" aria-hidden="true">
        <span className="dot-toggle__glow" />
        <span className="dot-toggle__thumb">
          <canvas ref={canvasRef} className="dot-toggle__canvas" />
        </span>
      </span>
    </button>
  );
}

export default DotMatrixThemeToggle;
