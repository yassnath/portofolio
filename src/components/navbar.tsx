"use client";

import { Languages, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/lib/portfolio";
import { useSitePreferences } from "@/components/site-preferences";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { copy, language, setLanguage } = useSitePreferences();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition duration-300",
        scrolled
          ? "border-glass-border/90 bg-background/95 shadow-[0_12px_32px_rgba(2,6,23,0.24)]"
          : "border-transparent bg-background/88",
      )}
    >
      <nav className="section-shell flex h-[4.5rem] items-center justify-between gap-4 md:h-20">
        <a className="focus-ring inline-flex min-w-0 items-center gap-2 rounded-lg text-base font-bold tracking-wide text-slate-50" href="#home" aria-label="Go to home">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-primary/35 bg-primary/12 text-sm text-secondary shadow-[0_0_24px_rgba(59,130,246,0.18)]">
            N
          </span>
          <span className="truncate">{profile.shortName}</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {copy.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-lg px-2.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-surface/80 hover:text-slate-50 xl:px-3"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <PreferenceControls
            language={language}
            languageLabel={copy.controls.languageLabel}
            setLanguage={setLanguage}
          />
          <Button href="#contact" className="px-4 xl:px-5">{copy.controls.contact}</Button>
        </div>

        <button
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-glass-border bg-surface/85 text-slate-100 shadow-[0_10px_28px_rgba(2,6,23,0.22)] lg:hidden"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      <div
        className={cn(
          "section-shell overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden",
          open ? "max-h-[560px] pb-5 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="rounded-xl border border-glass-border bg-background/96 p-2 shadow-2xl">
          {copy.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring block rounded-lg px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-surface hover:text-slate-50"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 grid gap-2 border-t border-glass-border pt-2">
            <PreferenceControls
              language={language}
              languageLabel={copy.controls.languageLabel}
              setLanguage={setLanguage}
              compact
            />
            <Button href="#contact" className="w-full px-3" onClick={() => setOpen(false)}>
              {copy.controls.contact}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

type PreferenceControlsProps = {
  language: "en" | "in";
  languageLabel: string;
  setLanguage: (language: "en" | "in") => void;
  compact?: boolean;
};

function PreferenceControls({ language, languageLabel, setLanguage, compact = false }: PreferenceControlsProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-glass-border bg-surface/75 p-1 shadow-[inset_0_1px_0_rgba(248,250,252,0.05),0_12px_28px_rgba(2,6,23,0.2)]",
        compact && "w-full justify-between",
      )}
      aria-label={languageLabel}
    >
      <span className="hidden items-center gap-1.5 px-2.5 text-xs font-semibold text-muted-copy sm:inline-flex">
        <Languages size={14} aria-hidden="true" />
        {languageLabel}
      </span>
      <span className="grid w-full grid-cols-2 gap-1 sm:w-auto">
        {(["en", "in"] as const).map((item) => (
          <button
            key={item}
            type="button"
            className={cn(
              "focus-ring h-8 rounded-full px-3 text-xs font-black uppercase tracking-[0.08em] transition duration-200",
              language === item
                ? "bg-gradient-to-r from-primary to-accent text-white shadow-[0_8px_22px_rgba(59,130,246,0.28)]"
                : "text-muted-copy hover:bg-background/70 hover:text-[var(--text)]",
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
