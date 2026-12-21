"use client";

import type { CSSProperties } from "react";
import { ArrowDownRight, Mail, Terminal } from "lucide-react";
import { useSitePreferences } from "@/components/site-preferences";
import { Button } from "@/components/ui/button";
import { HeroSnapshot } from "./hero/hero-snapshot";

export function HeroSection() {
  const { copy } = useSitePreferences();
  const { hero } = copy;

  return (
    <section
      id="home"
      className="section-shell flex scroll-mt-20 items-start pt-[4.5rem] pb-4 sm:pt-[4.75rem] sm:pb-6 lg:pt-[5.15rem] lg:pb-7"
    >
      <div className="hero-frame premium-border grid w-full grid-cols-1 items-center gap-6 p-4 sm:p-6 md:p-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] lg:gap-8 xl:p-8">
        <div className="min-w-0">
          <div
            className="motion-fade-up mb-4 inline-flex max-w-full items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 sm:px-3.5 sm:text-sm"
            style={{ "--delay": "0ms" } as CSSProperties}
          >
            <span className="status-pulse h-2 w-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
            <Terminal size={14} className="shrink-0" aria-hidden="true" />
            <span className="min-w-0 leading-snug">{hero.eyebrow}</span>
          </div>

          <h1
            style={{ "--delay": "70ms" } as CSSProperties}
            className="motion-fade-up text-balance text-[clamp(1.7rem,3.4vw,3.15rem)] font-extrabold leading-[1.1] tracking-tight text-slate-50"
          >
            {hero.title}
          </h1>

          <p
            style={{ "--delay": "140ms" } as CSSProperties}
            className="motion-fade-up mt-3.5 max-w-2xl text-[0.95rem] leading-relaxed text-muted-copy sm:mt-4 sm:text-[1.04rem]"
          >
            {hero.description}
          </p>

          <div
            style={{ "--delay": "200ms" } as CSSProperties}
            className="motion-fade-up mt-4 grid grid-cols-1 gap-2.5 sm:mt-5 sm:grid-cols-3 sm:gap-3"
          >
            {hero.signals.map((signal) => (
              <div key={signal.label} className="glass-card rounded-xl p-3 transition hover:border-secondary/40 sm:p-3.5">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-secondary">{signal.label}</p>
                <p className="mt-1 text-sm font-medium leading-snug text-slate-200">{signal.value}</p>
              </div>
            ))}
          </div>

          <div
            style={{ "--delay": "260ms" } as CSSProperties}
            className="motion-fade-up mt-4 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:flex-wrap sm:gap-3"
          >
            <Button href="#projects" className="w-full sm:w-auto">
              {hero.primaryCta}
              <ArrowDownRight size={17} aria-hidden="true" />
            </Button>
            <Button href="#contact" variant="secondary" className="w-full sm:w-auto">
              <Mail size={17} aria-hidden="true" />
              {hero.secondaryCta}
            </Button>
          </div>

          <div
            style={{ "--delay": "320ms" } as CSSProperties}
            className="motion-fade-up mt-5 flex flex-wrap gap-2"
          >
            {hero.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-md border border-glass-border bg-background/60 px-2.5 py-1 text-xs font-medium text-slate-300 sm:px-3 sm:py-1.5 sm:text-sm"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <HeroSnapshot hero={hero} />
      </div>
    </section>
  );
}
