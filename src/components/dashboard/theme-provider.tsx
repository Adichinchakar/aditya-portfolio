"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function initialTheme(): Theme {
  const stored = localStorage.getItem("dashboard-theme") as Theme | null;
  if (stored) return stored;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

const noopSubscribe = () => () => {};

export function DashboardThemeProvider({ children }: { children: ReactNode }) {
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [chosen, setChosen] = useState<Theme | null>(null);
  const theme: Theme = chosen ?? (mounted ? initialTheme() : "dark");

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem("dashboard-theme", next);
    setChosen(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        className={`dashboard-root ${theme === "light" ? "light" : ""}`}
        style={!mounted ? { visibility: "hidden" } : undefined}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useDashboardTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useDashboardTheme must be used within DashboardThemeProvider");
  }
  return context;
}
