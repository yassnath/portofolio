"use client";

import { BadgeCheck } from "lucide-react";
import { AnimatedSection, CountUp, RevealArticle } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useSitePreferences } from "@/components/site-preferences";
import { getIconTextTone } from "@/lib/icon-tones";
import { cn } from "@/lib/utils";

export function CertificationsSection() {
  const { copy } = useSitePreferences();
  const { certificationsSection, certifications, education } = copy;

  return (
    <AnimatedSection id="certifications">
      <div className="section-shell">
        <SectionHeading
          eyebrow={certificationsSection.eyebrow}
          title={certificationsSection.title}
          description={certificationsSection.description}
        />

        <div className="grid gap-4 sm:gap-5 xl:grid-cols-[1fr_0.78fr]">
          <div className="order-2 grid gap-3.5 sm:gap-5 md:grid-cols-2 xl:order-1 xl:grid-cols-1">
            {certifications.map((certification, index) => {
              const isOddLast =
                index === certifications.length - 1 && certifications.length % 2 === 1;
              return (
                <RevealArticle
                  key={certification.issuer}
                  delay={index * 0.05}
                  className={`glass-card group relative overflow-hidden rounded-2xl p-3.5 transition hover:-translate-y-0.5 hover:border-secondary/60 sm:p-6 ${
                    isOddLast ? "md:col-span-2 xl:col-span-1" : ""
                  }`}
                >
                  <div className="gradient-rail absolute inset-x-0 top-0 h-1 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                  <h3 className="text-base font-bold text-slate-50 sm:text-xl">{certification.issuer}</h3>
                  <ul className="mt-3 space-y-2 sm:mt-5 sm:space-y-3">
                    {certification.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[0.82rem] leading-5 text-slate-300 sm:gap-3 sm:text-sm sm:leading-6">
                        <BadgeCheck size={16} className={cn("mt-0.5 shrink-0 sm:mt-1", getIconTextTone(index))} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </RevealArticle>
              );
            })}
          </div>

          <RevealArticle
            id="education"
            delay={0.08}
            className="premium-border order-1 rounded-2xl p-4 sm:p-7 xl:sticky xl:top-28 xl:order-2 xl:self-start"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">{education.eyebrow}</p>
            <h3 className="mt-2 text-lg font-bold text-slate-50 sm:mt-3 sm:text-2xl">{education.institution}</h3>
            <p className="mt-1.5 text-sm text-slate-200 sm:mt-3 sm:text-lg">{education.degree}</p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3 xl:grid-cols-1">
              <div className="rounded-xl border border-glass-border bg-background/58 p-3 sm:p-4">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-400 sm:text-xs">{education.periodLabel}</p>
                <p className="mt-1.5 text-base font-bold text-slate-50 sm:mt-2 sm:text-lg">{education.period}</p>
              </div>
              <div className="rounded-xl border border-glass-border bg-background/58 p-3 sm:p-4">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-400 sm:text-xs">{education.gpaLabel}</p>
                <p className="mt-1.5 text-base font-bold text-primary sm:mt-2 sm:text-lg">
                  <CountUp value={education.gpa} />
                </p>
              </div>
            </div>
          </RevealArticle>
        </div>
      </div>
    </AnimatedSection>
  );
}
