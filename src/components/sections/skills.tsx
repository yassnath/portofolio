"use client";

import { AnimatedSection, RevealArticle } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useSitePreferences } from "@/components/site-preferences";
import { getIconTone } from "@/lib/icon-tones";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  const { copy } = useSitePreferences();
  const { skillsSection, skills } = copy;

  return (
    <AnimatedSection id="skills">
      <div className="section-shell">
        <SectionHeading
          eyebrow={skillsSection.eyebrow}
          title={skillsSection.title}
          description={skillsSection.description}
        />

        <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {skills.map((group, index) => {
            const Icon = group.icon;
            return (
              <RevealArticle
                key={group.title}
                delay={index * 0.04}
                className="glass-card group relative min-w-0 overflow-hidden rounded-2xl p-3 transition hover:-translate-y-0.5 hover:border-secondary/60 sm:p-5"
              >
                <div className="gradient-rail absolute inset-x-0 top-0 h-1 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                <div className="mb-3 flex items-center gap-2.5 sm:mb-5 sm:gap-3">
                  <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border sm:h-11 sm:w-11", getIconTone(index))}>
                    <Icon size={18} className="sm:h-[21px] sm:w-[21px]" aria-hidden="true" />
                  </div>
                  <h3 className="min-w-0 text-sm font-bold leading-snug text-slate-50 sm:text-lg">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-glass-border bg-background/65 px-2 py-1 text-[0.72rem] text-slate-300 transition group-hover:border-primary/35 sm:px-3 sm:py-1.5 sm:text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </RevealArticle>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
