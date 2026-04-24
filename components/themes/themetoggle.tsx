"use client";

import { useTheme } from "./themeprovider";

export default function ThemeToggle() {
  const { theme, setting, setSetting, toggle } = useTheme();

  return (
    <div className="flex items-center gap-2">
      {/* Quick toggle light/dark */}
      <button
        type="button"
        onClick={toggle}
        className="h-10 px-3 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] text-sm font-semibold hover:bg-[var(--background-tertiary)] transition-colors"
        aria-label="Toggle theme"
        title="Toggle theme"
      >
        {theme === "dark" ? "Dark" : "Light"}
      </button>

      {/* Optional: allow System mode */}
      <button
        type="button"
        onClick={() => setSetting(setting === "system" ? theme : "system")}
        className="h-10 px-3 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] text-sm font-semibold hover:bg-[var(--background-tertiary)] transition-colors"
        aria-label="Toggle system theme"
        title="System theme"
      >
        {setting === "system" ? "System ✓" : "System"}
      </button>
    </div>
  );
}