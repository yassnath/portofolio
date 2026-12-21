"use client";

import { useState } from "react";
import { CalendarDays, ChevronDown, ChevronUp } from "lucide-react";
import { AnimatedSection, RevealArticle } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useSitePreferences } from "@/components/site-preferences";
import { getIconTextTone } from "@/lib/icon-tones";
import { cn } from "@/lib/utils";

const INITIAL_VISIBLE = 3;

export function ExperienceSection() {
  const { copy } = useSitePreferences();
  const { experienceSection, experiences } = copy;
  const [expanded, setExpanded] = useState(false);

  const visibleExperiences = expanded ? experiences : experiences.slice(0, INITIAL_VISIBLE);
  const hasMore = experiences.length > INITIAL_VISIBLE;

  return (
    <AnimatedSection id="experience">
      <div className="section-shell">
        <SectionHeading
          eyebrow={experienceSection.eyebrow}
          title={experienceSection.title}
          description={experienceSection.description}
        />

        <div className="relative">
          <div className="timeline-line absolute left-4 top-2 hidden h-[calc(100%-1rem)] w-px sm:block" aria-hidden="true" />
          <div className="space-y-3.5">
            {visibleExperiences.map((experience, index) => (
              <RevealArticle
                key={`${experience.company}-${experience.period}`}
                delay={index * 0.04}
                direction="left"
                className="relative sm:pl-12"
              >
                <div className="absolute left-1 top-6 hidden h-6 w-6 rounded-full border border-primary/50 bg-background p-1 sm:block">
                  <span className="block h-full rounded-full bg-secondary" />
                </div>
                <div className="rounded-2xl border border-glass-border bg-surface/65 p-4 transition duration-200 hover:border-primary/45 sm:p-6">
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-slate-50 sm:text-xl">{experience.company}</h3>
                      <p className="mt-1 text-sm font-semibold text-secondary">{experience.role}</p>
                    </div>
                    <div className="inline-flex w-fit max-w-full shrink-0 items-center gap-2 rounded-md border border-glass-border bg-background/75 px-2.5 py-1 text-xs font-medium text-slate-300">
                      <CalendarDays size={13} className={cn("shrink-0", getIconTextTone(index))} aria-hidden="true" />
                      <span className="min-w-0 tabular-nums">{experience.period}</span>
                    </div>
                  </div>
                  <p className="mobile-justify mt-3 text-sm leading-relaxed text-muted-copy sm:mt-3.5">{experience.description}</p>
                </div>
              </RevealArticle>
            ))}
          </div>

          {hasMore ? (
            <div className="mt-6 flex justify-center sm:justify-start sm:pl-12">
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                className="focus-ring inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-glass-border bg-surface px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-secondary/60 hover:bg-surface-2 hover:text-secondary sm:w-auto"
              >
                {expanded ? (
                  <>
                    <ChevronUp size={16} aria-hidden="true" />
                    <span>{experienceSection.showLess}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown size={16} aria-hidden="true" />
                    <span>
                      {experienceSection.showAll} ({experiences.length})
                    </span>
                  </>
                )}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </AnimatedSection>
  );
}
