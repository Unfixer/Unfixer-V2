"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type PortfolioTheme = "vice-city" | "los-santos";

interface PortfolioThemeContextValue {
  theme: PortfolioTheme;
  setTheme: (theme: PortfolioTheme) => void;
  toggleTheme: () => void;
  preloaderTrigger: number;
  replayPreloader: () => void;
}

export const THEME_STORAGE_KEY = "portfolio-theme";

const PortfolioThemeContext = createContext<PortfolioThemeContextValue>({
  theme: "vice-city",
  setTheme: () => {},
  toggleTheme: () => {},
  preloaderTrigger: 0,
  replayPreloader: () => {},
});

function readSavedTheme(): PortfolioTheme {
  if (typeof window === "undefined") return "vice-city";
  try {
    const attrTheme = document.documentElement.getAttribute("data-theme");
    if (attrTheme === "los-santos" || attrTheme === "vice-city") {
      return attrTheme;
    }
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "los-santos" || saved === "vice-city") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "vice-city";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<PortfolioTheme>("vice-city");
  const [preloaderTrigger, setPreloaderTrigger] = useState(0);

  const applyThemeToDOM = useCallback((nextTheme: PortfolioTheme) => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("data-theme", nextTheme);
    root.classList.add("dark");
    root.classList.remove("theme-vice-city", "theme-los-santos");
    root.classList.add(`theme-${nextTheme}`);
  }, []);

  useEffect(() => {
    const syncInitialTheme = () => {
      const initialTheme = readSavedTheme();
      setThemeState(initialTheme);
      applyThemeToDOM(initialTheme);
    };

    const frameId = window.requestAnimationFrame(syncInitialTheme);
    return () => window.cancelAnimationFrame(frameId);
  }, [applyThemeToDOM]);

  const setTheme = useCallback(
    (nextTheme: PortfolioTheme) => {
      setThemeState(nextTheme);
      applyThemeToDOM(nextTheme);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        // Ignore storage write errors in restricted environments
      }
    },
    [applyThemeToDOM]
  );

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: PortfolioTheme =
        prev === "vice-city" ? "los-santos" : "vice-city";
      applyThemeToDOM(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, [applyThemeToDOM]);

  const replayPreloader = useCallback(() => {
    setPreloaderTrigger((prev) => prev + 1);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      preloaderTrigger,
      replayPreloader,
    }),
    [theme, setTheme, toggleTheme, preloaderTrigger, replayPreloader]
  );

  return (
    <PortfolioThemeContext.Provider value={value}>
      {children}
    </PortfolioThemeContext.Provider>
  );
}

export function usePortfolioTheme() {
  return useContext(PortfolioThemeContext);
}
