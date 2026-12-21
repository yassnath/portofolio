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

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {skills.map((group, index) => {
            const Icon = group.icon;
            return (
              <RevealArticle
                key={group.title}
                delay={index * 0.05}
                className="glass-card group relative overflow-hidden rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-secondary/60"
              >
                <div className="gradient-rail absolute inset-x-0 top-0 h-1 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                <div className="mb-5 flex items-center gap-3">
                  <div className={cn("flex h-11 w-11 items-center justify-center rounded-lg border", getIconTone(index))}>
                    <Icon size={21} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-50">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-glass-border bg-background/65 px-3 py-1.5 text-sm text-slate-300 transition group-hover:border-primary/35">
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
