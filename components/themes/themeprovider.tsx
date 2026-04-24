"use client";

import React from "react";

type Theme = "light" | "dark";
type ThemeSetting = Theme | "system";

type ThemeContextValue = {
  theme: Theme;                 // resolved theme actually applied
  setting: ThemeSetting;        // user's preference
  setSetting: (t: ThemeSetting) => void;
  setTheme: (theme: Theme) => void;  // directly set theme (bypasses "system" mode)
  toggle: () => void;           // toggles light/dark (keeps "system" out of the way)
};

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [setting, setSetting] = React.useState<ThemeSetting>("system");
  const [resolvedTheme, setResolvedTheme] = React.useState<Theme>("dark");

  // Load saved setting on first mount
  React.useEffect(() => {
    const saved = window.localStorage.getItem("theme") as ThemeSetting | null;
    const initialSetting: ThemeSetting = saved ?? "system";
    setSetting(initialSetting);

    const resolved =
      initialSetting === "system" ? getSystemTheme() : initialSetting;
    setResolvedTheme(resolved);
    applyTheme(resolved);
  }, []);

  // React to system changes when in "system" mode
  React.useEffect(() => {
    if (setting !== "system") return;

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      const resolved = getSystemTheme();
      setResolvedTheme(resolved);
      applyTheme(resolved);
    };

    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, [setting]);

  // Apply setting changes
  React.useEffect(() => {
    if (typeof window === "undefined") return;

    window.localStorage.setItem("theme", setting);

    const resolved =
      setting === "system" ? getSystemTheme() : setting;
    setResolvedTheme(resolved);
    applyTheme(resolved);
  }, [setting]);

  // Direct theme setter (sets setting to the theme, exits "system" mode)
  const setTheme = React.useCallback((theme: Theme) => {
    setSetting(theme);
  }, []);

  // Toggle between light and dark
  const toggle = React.useCallback(() => {
    setResolvedTheme((current) => {
      const next: Theme = current === "dark" ? "light" : "dark";
      setSetting(next);
      return next;
    });
  }, []);

  const value: ThemeContextValue = {
    theme: resolvedTheme,
    setting,
    setSetting,
    setTheme,
    toggle,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}