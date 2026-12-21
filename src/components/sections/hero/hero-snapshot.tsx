"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { CountUp } from "@/components/motion";
import { profile, type PortfolioCopy } from "@/data";
import { getIconTone } from "@/lib/icon-tones";
import { cn } from "@/lib/utils";

type HeroSnapshotProps = {
  hero: PortfolioCopy["hero"];
};

export function HeroSnapshot({ hero }: HeroSnapshotProps) {
  return (
    <div
      className="motion-fade-up relative w-full lg:justify-self-end"
      style={{ "--delay": "220ms" } as CSSProperties}
    >
      <div className="rounded-2xl border border-glass-border bg-background/70 p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-glass-border pb-3.5">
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
              <p className="truncate text-base font-bold text-slate-50">{profile.name}</p>
              <p className="mt-1 text-xs leading-5 text-muted-copy sm:text-sm">{hero.profileLine}</p>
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

        <div className="mt-3.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {hero.highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-glass-border bg-surface/45 p-3 transition hover:border-secondary/40"
              >
                <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border", getIconTone(index))}>
                  <Icon size={18} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-100">{item.label}</p>
                  <p className="mt-0.5 text-xs leading-snug text-muted-copy">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
