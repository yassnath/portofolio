"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data";
import { useSitePreferences } from "@/components/site-preferences";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const { copy, language, theme, setLanguage, setTheme } = useSitePreferences();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = copy.navItems.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [copy.navItems]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition duration-200",
        scrolled
          ? "border-glass-border bg-background/92 shadow-[0_10px_30px_rgba(2,6,23,0.35)]"
          : "border-transparent bg-background/75",
      )}
    >
      <nav className="section-shell flex h-15 items-center justify-between gap-3 sm:h-16 lg:h-[4.25rem]">
        <a
          className="focus-ring group inline-flex min-w-0 items-center gap-2.5 rounded-lg py-1 pr-2 text-sm font-bold tracking-wide text-slate-50 transition sm:text-base"
          href="#home"
          aria-label="Go to home"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-primary/35 bg-primary/15 text-sm font-extrabold text-secondary transition duration-200 group-hover:scale-105 group-hover:border-secondary/60 group-hover:bg-primary/25 group-hover:shadow-[0_0_18px_rgba(34,211,238,0.26)]">
            AN
          </span>
          <span className="truncate transition-colors duration-200 group-hover:text-secondary">{profile.shortName}</span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {copy.navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "focus-ring group relative rounded-lg border px-2 py-2 text-[0.82rem] font-medium transition-all duration-200 hover:-translate-y-px xl:px-3 xl:text-sm",
                  isActive
                    ? "border-primary/30 bg-primary/12 text-secondary shadow-[0_0_18px_rgba(59,130,246,0.14)]"
                    : "border-transparent text-slate-300 hover:border-primary/25 hover:bg-primary/10 hover:text-slate-50 hover:shadow-[0_4px_18px_rgba(34,211,238,0.12)]",
                )}
              >
                <span className="relative z-10">{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "gradient-rail pointer-events-none absolute inset-x-3 bottom-1 h-[2px] origin-center rounded-full transition-transform duration-200 ease-out",
                    isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100",
                  )}
                />
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeSwitcher theme={theme} language={language} setTheme={setTheme} />
          <LanguageSwitcher
            language={language}
            languageLabel={copy.controls.languageLabel}
            setLanguage={setLanguage}
          />
          <Button href="#contact" className="min-h-10 px-3 text-xs xl:px-5 xl:text-sm">
            {copy.controls.contact}
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSwitcher theme={theme} language={language} setTheme={setTheme} />
          <button
            className="focus-ring inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-glass-border bg-surface text-slate-100 transition hover:border-secondary/50"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "section-shell overflow-hidden transition-[max-height,opacity] duration-250 lg:hidden",
          open ? "max-h-[600px] pb-4 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="rounded-xl border border-glass-border bg-surface/98 p-2 shadow-2xl">
          <div className="grid gap-0.5">
            {copy.navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "focus-ring group flex min-h-11 items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "border-primary/30 bg-primary/12 text-secondary"
                      : "border-transparent text-slate-200 hover:translate-x-1 hover:border-primary/25 hover:bg-primary/10 hover:text-slate-50",
                  )}
                  onClick={() => setOpen(false)}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-transform duration-200",
                      isActive ? "scale-100 bg-secondary" : "scale-0 bg-secondary group-hover:scale-100",
                    )}
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
          <div className="mt-2 grid gap-2.5 border-t border-glass-border pt-3">
            <LanguageSwitcher
              language={language}
              languageLabel={copy.controls.languageLabel}
              setLanguage={setLanguage}
              compact
            />
            <Button href="#contact" className="w-full" onClick={() => setOpen(false)}>
              {copy.controls.contact}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
