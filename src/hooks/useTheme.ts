"use client";

import { useState, useEffect } from "react";

type Theme = "light" | "dark" | "system";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    const stored = localStorage.getItem("pokedex-theme") as Theme | null;
    if (stored) setTheme(stored);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") {
      root.classList.remove("dark", "light");
      // Let CSS prefers-color-scheme handle it
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (isDark) root.classList.add("dark");
    } else {
      root.classList.remove("dark", "light");
      root.classList.add(theme);
    }
    localStorage.setItem("pokedex-theme", theme);
  }, [theme]);

  return { theme, setTheme };
}
