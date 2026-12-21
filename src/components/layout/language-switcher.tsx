"use client";

import type { Language } from "@/data";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  language: Language;
  languageLabel: string;
  setLanguage: (language: Language) => void;
  compact?: boolean;
};

export function LanguageSwitcher({
  language,
  languageLabel,
  setLanguage,
  compact = false,
}: LanguageSwitcherProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border border-glass-border bg-surface p-1",
        compact && "w-full",
      )}
      role="group"
      aria-label={languageLabel}
    >
      <span className={cn("grid grid-cols-2 gap-1", compact && "w-full")}>
        {(["en", "in"] as const).map((item) => (
          <button
            key={item}
            type="button"
            className={cn(
              "focus-ring h-8 min-w-10 cursor-pointer rounded-md px-2.5 text-xs font-bold uppercase tracking-wider transition duration-150",
              language === item
                ? "bg-primary text-white shadow-sm"
                : "text-muted-copy hover:bg-surface-2 hover:text-slate-100",
            )}
            onClick={() => setLanguage(item)}
            aria-pressed={language === item}
          >
            {item.toUpperCase()}
          </button>
        ))}
      </span>
    </div>
  );
}
