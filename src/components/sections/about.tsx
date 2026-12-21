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

        <div className="space-y-3 sm:space-y-4">
          <div className="premium-border overflow-hidden rounded-2xl p-4 sm:p-8">
            <div className="gradient-rail mb-3.5 h-1 w-20 rounded-full sm:mb-6 sm:w-24" aria-hidden="true" />
            <p className="mobile-justify text-[0.92rem] leading-6 text-slate-200 sm:text-lg sm:leading-8">
              {about.body}
            </p>
            <p className="mobile-justify mt-3 text-[0.88rem] leading-6 text-muted-copy sm:mt-5 sm:text-base sm:leading-7">
              {about.bodyMuted}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:gap-3">
            {quickFacts.map((fact, index) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="glass-card min-w-0 rounded-xl p-3 transition hover:-translate-y-0.5 hover:border-secondary/60 sm:p-4"
                >
                  <div className={cn("mb-1.5 flex items-center gap-1.5 sm:mb-3 sm:gap-2", getIconTextTone(index))}>
                    <Icon size={16} className="shrink-0 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                    <p className="truncate text-xs font-semibold text-slate-100 sm:text-sm">{fact.label}</p>
                  </div>
                  <p className="mobile-justify break-words text-xs leading-5 text-muted-copy sm:text-sm sm:leading-6">{fact.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
