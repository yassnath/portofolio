"use client";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { useSitePreferences } from "@/components/site-preferences";

export function AboutSection() {
  const { copy } = useSitePreferences();
  const { about, quickFacts } = copy;

  return (
    <AnimatedSection id="about">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.title}
          description={about.description}
        />

        <div className="space-y-6">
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
            {quickFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div key={fact.label} className="glass-card rounded-xl p-4 transition hover:-translate-y-0.5 hover:border-secondary/60">
                  <div className="mb-3 flex items-center gap-2 text-secondary">
                    <Icon size={18} aria-hidden="true" />
                    <p className="text-sm font-semibold text-slate-100">{fact.label}</p>
                  </div>
                  <p className="text-sm leading-6 text-muted-copy">{fact.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
