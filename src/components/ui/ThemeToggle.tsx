"use client";

import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const cycleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  const icon = theme === "dark" ? "\u2600\uFE0F" : theme === "light" ? "\uD83C\uDF19" : "\uD83D\uDCBB";
  const label =
    theme === "dark" ? "Dark" : theme === "light" ? "Light" : "System";

  return (
    <button
      onClick={cycleTheme}
      className="relative rounded-full p-2 bg-white/20 hover:bg-white/30 transition-colors"
      title={`Theme: ${label} (click to cycle)`}
      aria-label={`Current theme: ${label}. Click to switch.`}
    >
      <span className="text-lg leading-none">{icon}</span>
      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-white/80 whitespace-nowrap">
        {label}
      </span>
    </button>
  );
}
