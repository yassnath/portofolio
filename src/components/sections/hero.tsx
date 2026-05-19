"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDownRight, Mail, Sparkles } from "lucide-react";
import { useSitePreferences } from "@/components/site-preferences";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const { copy } = useSitePreferences();
  const { hero } = copy;

  return (
    <section id="home" className="section-shell flex scroll-mt-28 items-center pt-[5.5rem] pb-8 md:pt-28 md:pb-10 lg:min-h-[680px] xl:min-h-[720px] xl:pt-[5.5rem]">
      <div className="hero-frame grid w-full grid-cols-[minmax(0,1fr)] items-center gap-6 border border-glass-border/70 bg-background/58 px-4 py-7 shadow-[0_20px_70px_rgba(2,6,23,0.32)] sm:px-6 sm:py-8 md:px-8 md:py-9 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.72fr)] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(390px,0.82fr)] xl:gap-10 xl:px-10">
        <div className="min-w-0 max-w-3xl">
          <div
            className="motion-fade-up mb-6 inline-flex max-w-full items-center gap-3 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-2 text-left text-sm font-semibold text-sky-100 shadow-[0_0_32px_rgba(59,130,246,0.12)] sm:px-4"
            style={{ "--delay": "0ms" } as CSSProperties}
          >
            <span className="status-pulse h-2.5 w-2.5 rounded-full bg-success" aria-hidden="true" />
            <Sparkles size={16} aria-hidden="true" />
            <span className="min-w-0 leading-5">{hero.eyebrow}</span>
          </div>

          <h1
            style={{ "--delay": "80ms" } as CSSProperties}
            className="motion-fade-up gradient-text text-balance text-[2.18rem] font-black leading-[1.1] min-[390px]:text-[2.38rem] sm:text-5xl md:text-[3.05rem] md:leading-[1.06] lg:text-[2.72rem] xl:text-[3.08rem] xl:leading-[1.04] 2xl:text-[3.42rem]"
          >
            {hero.title}
          </h1>

          <p
            style={{ "--delay": "160ms" } as CSSProperties}
            className="motion-fade-up mt-5 max-w-2xl text-base leading-7 text-muted-copy sm:text-lg sm:leading-8"
          >
            {hero.description}
          </p>

          <div
            style={{ "--delay": "220ms" } as CSSProperties}
            className="motion-fade-up mt-6 hidden gap-3 sm:grid md:grid-cols-3"
          >
            {hero.signals.map((signal) => (
              <div key={signal.label} className="glass-card rounded-xl p-3.5 transition hover:border-secondary/60">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{signal.label}</p>
                <p className="mt-2 text-sm font-semibold leading-5 text-slate-100">{signal.value}</p>
              </div>
            ))}
          </div>

          <div
            style={{ "--delay": "300ms" } as CSSProperties}
            className="motion-fade-up mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <Button href="#projects" className="shadow-[0_18px_60px_rgba(59,130,246,0.28)]">
              {hero.primaryCta}
              <ArrowDownRight size={18} aria-hidden="true" />
            </Button>
            <Button href="#contact" variant="secondary">
              <Mail size={18} aria-hidden="true" />
              {hero.secondaryCta}
            </Button>
          </div>

          <div
            style={{ "--delay": "380ms" } as CSSProperties}
            className="motion-fade-up mt-5 flex flex-wrap gap-2.5 sm:gap-3"
          >
            {hero.badges.map((badge) => (
              <span key={badge} className="rounded-full border border-glass-border bg-surface/68 px-3 py-1.5 text-sm font-medium text-slate-200 shadow-[inset_0_1px_0_rgba(248,250,252,0.04)] sm:px-3.5 sm:py-2">
                {badge}
              </span>
            ))}
          </div>

          <HeroStats stats={hero.stats} />
        </div>

        <div
          className="motion-fade-up relative mx-auto w-full max-w-[760px] lg:max-w-[430px] lg:justify-self-end xl:max-w-[500px]"
          style={{ "--delay": "260ms" } as CSSProperties}
        >
          <div className="premium-border overflow-hidden rounded-[22px] p-4 sm:rounded-[24px] sm:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-glass-border pb-4">
              <div>
                <p className="text-sm font-semibold text-slate-50">{hero.panelTitle}</p>
                <p className="text-xs text-muted-copy">{hero.panelSubtitle}</p>
              </div>
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              </div>
            </div>

            <div className="rounded-2xl border border-glass-border bg-background/64 p-3.5">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-primary/30 bg-surface sm:h-18 sm:w-18">
                  <Image src="/images/andreas-profile.png" alt="Professional avatar placeholder for Andreas Natanael Irawan" fill sizes="72px" className="object-cover" priority />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-bold text-slate-50">Andreas Nath</p>
                  <p className="mt-1 text-sm leading-5 text-muted-copy">{hero.profileLine}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-glass-border bg-surface/70 p-3">
                  <p className="text-xl font-black text-slate-50">{stat.value}</p>
                  <p className="mt-1 text-[0.67rem] font-bold uppercase tracking-[0.16em] text-muted-copy">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-2.5">
              {hero.highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 rounded-xl border border-glass-border bg-background/58 p-3.5 transition hover:border-secondary/60">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-secondary">
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-50">{item.label}</p>
                      <p className="mt-0.5 text-xs text-muted-copy">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStats({ stats }: { stats: ReadonlyArray<{ value: string; label: string }> }) {
  return (
    <div
      style={{ "--delay": "460ms" } as CSSProperties}
      className="motion-fade-up mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:hidden"
    >
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl border border-glass-border bg-surface/80 p-3.5 transition hover:border-primary/60 sm:p-4">
          <p className="text-xl font-bold text-slate-50">{stat.value}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-muted-copy">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
