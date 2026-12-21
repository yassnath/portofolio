"use client";

import { AnimatedSection } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useSitePreferences } from "@/components/site-preferences";
import { getIconTextTone } from "@/lib/icon-tones";
import { cn } from "@/lib/utils";

export function AboutSection() {
  const { copy } = useSitePreferences();
  const { about, quickFacts } = copy;

  return (
    <AnimatedSection id="about">
      <div className="section-shell grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.title}
          description={about.description}
          className="mb-0"
        />

        <div className="space-y-4">
          <div className="premium-border overflow-hidden rounded-2xl p-6 sm:p-8">
            <div className="gradient-rail mb-6 h-1 w-24 rounded-full" aria-hidden="true" />
            <p className="text-lg leading-8 text-slate-200">
              {about.body}
            </p>
            <p className="mt-5 text-base leading-7 text-muted-copy">
              {about.bodyMuted}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {quickFacts.map((fact, index) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className={cn(
                    "glass-card min-w-0 rounded-xl p-4 transition hover:-translate-y-0.5 hover:border-secondary/60",
                    index === quickFacts.length - 1 && "sm:col-span-2",
                  )}
                >
                  <div className={cn("mb-3 flex items-center gap-2", getIconTextTone(index))}>
                    <Icon size={18} className="shrink-0" aria-hidden="true" />
                    <p className="text-sm font-semibold text-slate-100">{fact.label}</p>
                  </div>
                  <p className="break-words text-sm leading-6 text-muted-copy">{fact.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
