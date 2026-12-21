"use client";

import { Moon, Sun } from "lucide-react";
import type { Language } from "@/data";
import type { Theme } from "@/components/site-preferences";
import { cn } from "@/lib/utils";

type ThemeSwitcherProps = {
  theme: Theme;
  language: Language;
  setTheme: (theme: Theme) => void;
  compact?: boolean;
};

export function ThemeSwitcher({ theme, language, setTheme, compact = false }: ThemeSwitcherProps) {
  const isDark = theme === "dark";
  const nextTheme: Theme = isDark ? "light" : "dark";
  const label =
    language === "in"
      ? isDark
        ? "Ubah ke tema terang"
        : "Ubah ke tema gelap"
      : isDark
        ? "Switch to light theme"
        : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={label}
      title={label}
      className={cn(
        "focus-ring inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-glass-border bg-surface text-slate-100 transition hover:border-secondary/60 hover:text-secondary",
        compact
          ? "h-[42px] w-full px-3 text-xs font-bold uppercase tracking-wider"
          : "h-11 w-11 shrink-0 lg:h-[42px] lg:w-[42px]",
      )}
    >
      {isDark ? (
        <Sun size={16} className="text-amber-300" aria-hidden="true" />
      ) : (
        <Moon size={16} className="text-primary" aria-hidden="true" />
      )}
      {compact ? (
        <span>{language === "in" ? (isDark ? "Mode Terang" : "Mode Gelap") : isDark ? "Light Mode" : "Dark Mode"}</span>
      ) : null}
    </button>
  );
}
