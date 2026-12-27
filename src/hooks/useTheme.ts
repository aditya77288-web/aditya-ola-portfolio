import { useEffect, useState } from "react";

export type ThemeMode = "dark" | "light";

const STORAGE_KEY = "aditya-portfolio-theme-v2";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // ignore storage errors
  }
  return "dark";
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    // Snap theme surfaces crisply in one frame (prevents muddy mid-fade lag)
    // while keeping the dot-matrix toggle pill animation silky.
    root.dataset.themeSwitching = "true";
    root.dataset.theme = theme;
    void root.offsetHeight;
    const rafId = requestAnimationFrame(() => {
      delete root.dataset.themeSwitching;
    });

    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }

    return () => cancelAnimationFrame(rafId);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return { theme, toggleTheme };
}
