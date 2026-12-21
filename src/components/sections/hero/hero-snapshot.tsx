"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { CountUp } from "@/components/motion";
import { TechIcon } from "@/components/sections/skills/tech-icon";
import { profile, type PortfolioCopy } from "@/data";
import { cn } from "@/lib/utils";

type HeroSnapshotProps = {
  hero: PortfolioCopy["hero"];
};

const heroTechIcons = [
  "Next.js (App Router)",
  "Laravel",
  "C#",
  "Flutter",
  "Kotlin (Android)",
  "Jetpack Compose",
  "PostgreSQL",
  "SQL Server",
  "Supabase",
  "Docker",
  "Git",
  "RBAC",
] as const;

export function HeroSnapshot({ hero }: HeroSnapshotProps) {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  return (
    <div
      className="motion-fade-up relative w-full lg:justify-self-end"
      style={{ "--delay": "220ms" } as CSSProperties}
    >
      <div className="rounded-2xl border border-glass-border bg-background/70 p-3.5 sm:p-5">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-glass-border pb-3 sm:mb-4 sm:pb-3.5">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-50">{hero.panelTitle}</p>
            <p className="truncate text-xs text-muted-copy">{hero.panelSubtitle}</p>
          </div>
          <span className="shrink-0 rounded-md border border-primary/25 bg-primary/10 px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-secondary">
            {profile.location}
          </span>
        </div>

        <div className="rounded-xl border border-glass-border bg-surface/65 p-3.5">
          <div className="flex items-center gap-3.5">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-glass-border bg-surface sm:h-16 sm:w-16">
              <Image
                src="/images/andreas-profile.png"
                alt={profile.name}
                fill
                sizes="64px"
                className="object-cover"
                priority
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold leading-snug text-slate-50 sm:text-base">{profile.name}</p>
              <p className="mobile-justify mt-1 text-xs leading-5 text-muted-copy sm:text-sm">{hero.profileLine}</p>
            </div>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-glass-border bg-surface/55 p-3">
              <p className="text-lg font-bold tabular-nums text-slate-50 sm:text-xl">
                <CountUp value={stat.value} />
              </p>
              <p className="mt-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-copy">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div
          className="relative mt-3 overflow-x-clip rounded-xl border border-glass-border bg-surface/45 py-2.5 sm:mt-3.5"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          }}
          aria-label="Core technical stack"
        >
          <div className="tech-marquee-track gap-2.5 px-2.5">
            {[...heroTechIcons, ...heroTechIcons].map((name, index) => {
              const isSelected = selectedTech === name;
              return (
                <button
                  key={`${name}-${index}`}
                  type="button"
                  title={name}
                  aria-label={name}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedTech((prev) => (prev === name ? null : name))}
                  className={cn(
                    "focus-ring group/icon relative inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border bg-background/70 transition-all duration-150 hover:-translate-y-0.5 hover:border-secondary/60 hover:bg-surface-2",
                    isSelected
                      ? "border-secondary bg-primary/15 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                      : "border-glass-border",
                  )}
                >
                  <TechIcon name={name} />
                  <span
                    role="tooltip"
                    className={cn(
                      "pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-md border border-glass-border bg-surface px-2 py-1 text-[0.7rem] font-semibold text-slate-50 shadow-lg transition-all duration-150",
                      isSelected
                        ? "translate-y-0 opacity-100"
                        : "translate-y-1 opacity-0 group-hover/icon:translate-y-0 group-hover/icon:opacity-100 group-focus-visible/icon:translate-y-0 group-focus-visible/icon:opacity-100",
                    )}
                  >
                    {name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
