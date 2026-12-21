"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { AnimatedSection, RevealArticle } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useSitePreferences } from "@/components/site-preferences";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getIconTone } from "@/lib/icon-tones";
import { cn } from "@/lib/utils";
import type { PortfolioCopy } from "@/data";
import { TechIcon } from "./skills/tech-icon";

type SkillGroup = PortfolioCopy["skills"][number];

export function SkillsSection() {
  const { copy } = useSitePreferences();
  const { skillsSection, skills, projectsSection } = copy;
  const reduceMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const [selectedByGroup, setSelectedByGroup] = useState<Record<string, string | null>>({});
  const [pageIndex, setPageIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const gap = 10;
  const cardsPerPage = 2;
  const totalPages = Math.ceil(skills.length / cardsPerPage);
  const safePageIndex = Math.min(pageIndex, Math.max(0, totalPages - 1));

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;

    const updateWidth = () => setContainerWidth(element.getBoundingClientRect().width);
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || isPaused || isTouching || totalPages <= 1) return;

    const timer = window.setInterval(() => {
      setPageIndex((current) => (current >= totalPages - 1 ? 0 : current + 1));
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused, isTouching, reduceMotion, totalPages]);

  const cardWidth = useMemo(() => {
    if (containerWidth <= 0) return 0;
    return (containerWidth - gap * (cardsPerPage - 1)) / cardsPerPage;
  }, [containerWidth]);

  const pageStep = cardWidth > 0 ? (cardWidth + gap) * cardsPerPage : 0;
  const cardBasis = `calc((100% - ${gap * (cardsPerPage - 1)}px) / ${cardsPerPage})`;

  const goToPrevious = () =>
    setPageIndex((current) => (current <= 0 ? totalPages - 1 : current - 1));
  const goToNext = () =>
    setPageIndex((current) => (current >= totalPages - 1 ? 0 : current + 1));

  const toggleItem = (groupTitle: string, item: string) => {
    setSelectedByGroup((prev) => ({
      ...prev,
      [groupTitle]: prev[groupTitle] === item ? null : item,
    }));
  };

  return (
    <AnimatedSection id="skills">
      <div className="section-shell">
        <SectionHeading
          eyebrow={skillsSection.eyebrow}
          title={skillsSection.title}
          description={skillsSection.description}
        />

        {/* Mobile: 2 cards visible at once with horizontal auto-scroll & auto-loop */}
        <div className="md:hidden">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-0.5" role="group" aria-label="Skill slides">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-current={safePageIndex === index ? "true" : undefined}
                  aria-label={`Slide ${index + 1} of ${totalPages}`}
                  className="focus-ring inline-flex h-8 cursor-pointer items-center justify-center rounded-full px-1"
                  onClick={() => setPageIndex(index)}
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full transition-all ${
                      safePageIndex === index ? "w-6 bg-primary" : "w-2 bg-glass-border"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className="focus-ring inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-glass-border bg-surface text-slate-100 transition hover:border-secondary/60 hover:text-secondary"
                onClick={() => setIsPaused((value) => !value)}
                aria-label={isPaused ? projectsSection.play : projectsSection.pause}
              >
                {isPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="focus-ring inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-glass-border bg-surface text-slate-100 transition hover:border-secondary/60 hover:text-secondary"
                onClick={goToPrevious}
                aria-label="Previous skills"
              >
                <ArrowLeft size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="focus-ring inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-glass-border bg-surface text-slate-100 transition hover:border-secondary/60 hover:text-secondary"
                onClick={goToNext}
                aria-label="Next skills"
              >
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={viewportRef}
            className="overflow-hidden pt-2 pb-1 touch-pan-y"
            onTouchStart={(event) => {
              setIsTouching(true);
              touchStartX.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const startX = touchStartX.current;
              const endX = event.changedTouches[0]?.clientX ?? null;
              touchStartX.current = null;
              if (startX !== null && endX !== null) {
                const delta = startX - endX;
                if (delta > 36) goToNext();
                else if (delta < -36) goToPrevious();
              }
              setIsTouching(false);
            }}
            onTouchCancel={() => setIsTouching(false)}
          >
            <div
              className="flex transition-transform duration-500 ease-out will-change-transform"
              style={{
                gap: `${gap}px`,
                transform: pageStep > 0 ? `translate3d(-${safePageIndex * pageStep}px, 0, 0)` : undefined,
              }}
            >
              {skills.map((group, index) => (
                <SkillCard
                  key={group.title}
                  group={group}
                  index={index}
                  activeItem={selectedByGroup[group.title] ?? null}
                  onToggle={toggleItem}
                  cardBasis={cardBasis}
                  mobileSlide
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tablet & Desktop: full grid */}
        <div className="hidden gap-4 md:grid md:grid-cols-2 xl:grid-cols-4">
          {skills.map((group, index) => (
            <RevealArticle
              key={group.title}
              delay={index * 0.04}
              style={{ contain: "none" }}
              className="h-full"
            >
              <SkillCard
                group={group}
                index={index}
                activeItem={selectedByGroup[group.title] ?? null}
                onToggle={toggleItem}
              />
            </RevealArticle>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

type SkillCardProps = {
  group: SkillGroup;
  index: number;
  activeItem: string | null;
  onToggle: (groupTitle: string, item: string) => void;
  cardBasis?: string;
  mobileSlide?: boolean;
};

function SkillCard({ group, index, activeItem, onToggle, cardBasis, mobileSlide = false }: SkillCardProps) {
  const Icon = group.icon;

  return (
    <article
      style={{
        contain: "none",
        ...(cardBasis ? { flexBasis: cardBasis } : {}),
      }}
      className={cn(
        "glass-card group relative flex h-full min-w-0 flex-col overflow-visible rounded-2xl p-3.5 transition hover:-translate-y-0.5 hover:border-secondary/60 sm:p-5",
        mobileSlide && "shrink-0",
      )}
    >
      <div
        className="gradient-rail absolute inset-x-0 top-0 h-1 rounded-t-2xl opacity-0 transition group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="mb-3.5 flex items-center gap-2.5 sm:mb-4 sm:gap-3">
        <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border sm:h-10 sm:w-10", getIconTone(index))}>
          <Icon size={18} aria-hidden="true" />
        </div>
        <h3 className="min-w-0 text-sm font-bold leading-snug text-slate-50 sm:text-base">{group.title}</h3>
      </div>

      <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
        {group.items.map((item) => {
          const isSelected = activeItem === item;
          return (
            <button
              key={item}
              type="button"
              title={item}
              aria-label={item}
              aria-pressed={isSelected}
              onClick={() => onToggle(group.title, item)}
              className={cn(
                "focus-ring group/icon relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border bg-background/70 transition-all duration-150 hover:-translate-y-0.5 hover:border-secondary/60 hover:bg-surface-2",
                isSelected
                  ? "border-secondary bg-primary/15 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                  : "border-glass-border",
              )}
            >
              <TechIcon name={item} />
              <span
                role="tooltip"
                className={cn(
                  "pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-md border border-glass-border bg-surface px-2 py-1 text-[0.7rem] font-semibold text-slate-50 shadow-lg transition-all duration-150",
                  isSelected
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1 opacity-0 group-hover/icon:translate-y-0 group-hover/icon:opacity-100 group-focus-visible/icon:translate-y-0 group-focus-visible/icon:opacity-100",
                )}
              >
                {item}
              </span>
            </button>
          );
        })}
      </div>

      {activeItem ? (
        <p className="mt-3 text-center text-xs font-semibold text-secondary sm:text-left" aria-live="polite">
          {activeItem}
        </p>
      ) : null}
    </article>
  );
}
