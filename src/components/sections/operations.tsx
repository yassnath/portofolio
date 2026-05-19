"use client";

import Image from "next/image";
import { AnimatedSection } from "@/components/animated-section";
import { RevealArticle } from "@/components/reveal-article";
import { SectionHeading } from "@/components/section-heading";
import { useSitePreferences } from "@/components/site-preferences";

export function OperationsSection() {
  const { copy } = useSitePreferences();
  const { operationsSection, operationsDocs } = copy;

  return (
    <AnimatedSection id="operations" className="py-14 sm:py-18">
      <div className="section-shell">
        <SectionHeading
          eyebrow={operationsSection.eyebrow}
          title={operationsSection.title}
          description={operationsSection.description}
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {operationsDocs.map((item, index) => {
            const Icon = item.icon;

            return (
              <RevealArticle key={item.title} delay={index * 0.04} hover>
                <div className="group h-full overflow-hidden rounded-2xl border border-glass-border bg-surface/55 transition duration-300 hover:border-secondary/50 hover:bg-surface/70">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover opacity-90 transition duration-500 group-hover:scale-[1.03]"
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/88 via-background/16 to-transparent" aria-hidden="true" />
                    <div className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-background/72 text-secondary shadow-[0_12px_30px_rgba(2,6,23,0.35)]">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <p className="absolute inset-x-4 bottom-4 text-sm font-semibold leading-5 text-slate-100">{item.context}</p>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-50">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-copy">{item.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealArticle>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
