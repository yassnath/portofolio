"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Pause, Play } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { RevealArticle } from "@/components/reveal-article";
import { SectionHeading } from "@/components/section-heading";
import { useSitePreferences } from "@/components/site-preferences";

export function ProjectsSection() {
  const { copy } = useSitePreferences();
  const { projectsSection, projects } = copy;
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [slideWidth, setSlideWidth] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const maxIndex = Math.max(0, projects.length - visibleCount);
  const safeActiveIndex = Math.min(activeIndex, maxIndex);
  const gap = 16;

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1280) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 768) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    const updateSlideWidth = () => {
      const firstCard = trackRef.current?.firstElementChild;
      if (firstCard instanceof HTMLElement) {
        setSlideWidth(firstCard.getBoundingClientRect().width + gap);
      }
    };

    updateSlideWidth();
    window.addEventListener("resize", updateSlideWidth);
    return () => window.removeEventListener("resize", updateSlideWidth);
  }, [visibleCount, projects.length]);

  useEffect(() => {
    if (reduceMotion || isPaused || maxIndex === 0) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused, maxIndex, reduceMotion]);

  const cardBasis = useMemo(() => `calc((100% - ${gap * (visibleCount - 1)}px) / ${visibleCount})`, [visibleCount]);
  const goToPrevious = () => setActiveIndex((current) => (current <= 0 ? maxIndex : current - 1));
  const goToNext = () => setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));

  return (
    <AnimatedSection id="projects" className="py-14 sm:py-20">
      <div className="section-shell">
        <SectionHeading eyebrow={projectsSection.eyebrow} title={projectsSection.title} description={projectsSection.description} />

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex gap-2">
              {Array.from({ length: maxIndex + 1 }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`h-2.5 rounded-full transition-all ${safeActiveIndex === index ? "w-8 bg-primary" : "w-2.5 bg-glass-border hover:bg-secondary/70"}`}
                  aria-label={`Slide ${index + 1}`}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-lg border border-glass-border bg-surface/80 text-[var(--text)] transition hover:border-secondary/70"
                onClick={() => setIsPaused((value) => !value)}
                aria-label={isPaused ? projectsSection.play : projectsSection.pause}
              >
                {isPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-lg border border-glass-border bg-surface/80 text-[var(--text)] transition hover:border-secondary/70"
                onClick={goToPrevious}
                aria-label={projectsSection.previous}
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-lg border border-glass-border bg-surface/80 text-[var(--text)] transition hover:border-secondary/70"
                onClick={goToNext}
                aria-label={projectsSection.next}
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-4 transition-transform duration-500 ease-out"
              style={{ transform: `translate3d(-${safeActiveIndex * slideWidth}px, 0, 0)` }}
            >
              {projects.map((project, index) => (
                <RevealArticle
                  key={project.title}
                  delay={index * 0.03}
                  hover
                  className="premium-border group relative flex min-w-0 shrink-0 flex-col overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 hover:border-secondary/45"
                  style={{ flexBasis: cardBasis }}
                >
                  <div className="gradient-rail absolute inset-x-0 top-0 h-1 opacity-80" aria-hidden="true" />
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="mb-3 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-secondary">
                        <span className="text-primary">0{index + 1}</span>
                        {project.subtitle}
                      </div>
                      <h3 className="mt-2 text-xl font-bold leading-tight text-slate-50">{project.title}</h3>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-glass-border bg-background text-secondary transition group-hover:border-secondary/60 group-hover:bg-primary/10">
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </div>
                  </div>

                  <p className="mt-4 rounded-xl border border-glass-border bg-background/58 p-3.5 text-sm leading-6 text-muted-copy">{project.description}</p>

                  <div className="mt-4 grid gap-3">
                    <CaseStudyBlock label={projectsSection.challenge} text={project.problem} />
                    <CaseStudyBlock label={projectsSection.built} text={project.solution} />
                    <CaseStudyBlock label={projectsSection.outcome} text={project.impact} />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-copy">{projectsSection.features}</p>
                    <div className="grid gap-2">
                      {project.features.slice(0, 4).map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                          <CheckCircle2 size={16} className="text-success" aria-hidden="true" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto flex flex-col gap-3 border-t border-glass-border pt-5 sm:flex-row sm:flex-wrap">
                    {project.links.map((link) => {
                      const Icon = link.icon;
                      return (
                        <a
                          key={`${project.title}-${link.label}`}
                          href={link.href}
                          className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-glass-border bg-background/70 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-secondary/60 hover:text-secondary"
                        >
                          <Icon size={16} aria-hidden="true" />
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                </RevealArticle>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

function CaseStudyBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl border border-glass-border bg-background/58 p-3.5 transition group-hover:border-primary/35">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">{label}</p>
      <p className="text-sm leading-6 text-slate-300">{text}</p>
    </div>
  );
}
