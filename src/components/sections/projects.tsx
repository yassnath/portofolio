"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatedSection } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useSitePreferences } from "@/components/site-preferences";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { CarouselControls } from "./projects/carousel-controls";
import { ProjectCard } from "./projects/project-card";

export function ProjectsSection() {
  const { copy } = useSitePreferences();
  const { projectsSection, projects } = copy;
  const reduceMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const gap = 16;
  const maxIndex = Math.max(0, projects.length - visibleCount);
  const safeActiveIndex = Math.min(activeIndex, maxIndex);

  useEffect(() => {
    const updateLayout = () => {
      if (window.innerWidth >= 1280) setVisibleCount(3);
      else if (window.innerWidth >= 768) setVisibleCount(2);
      else setVisibleCount(1);
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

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
    if (reduceMotion || isPaused || isTouching || maxIndex === 0) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused, isTouching, maxIndex, reduceMotion]);

  const cardWidth = useMemo(() => {
    if (containerWidth <= 0) return 0;
    return (containerWidth - gap * (visibleCount - 1)) / visibleCount;
  }, [containerWidth, visibleCount]);

  const slideStep = cardWidth > 0 ? cardWidth + gap : 0;
  const cardBasis = useMemo(
    () => `calc((100% - ${gap * (visibleCount - 1)}px) / ${visibleCount})`,
    [visibleCount],
  );

  const goToPrevious = () => setActiveIndex((current) => (current <= 0 ? maxIndex : current - 1));
  const goToNext = () => setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));

  return (
    <AnimatedSection id="projects">
      <div className="section-shell">
        <SectionHeading
          eyebrow={projectsSection.eyebrow}
          title={projectsSection.title}
          description={projectsSection.description}
        />

        <div
          className="relative"
          role="region"
          aria-roledescription="carousel"
          aria-label={projectsSection.eyebrow}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              goToPrevious();
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              goToNext();
            }
          }}
        >
          <CarouselControls
            activeIndex={safeActiveIndex}
            maxIndex={maxIndex}
            isPaused={isPaused}
            labels={{
              pause: projectsSection.pause,
              play: projectsSection.play,
              previous: projectsSection.previous,
              next: projectsSection.next,
            }}
            onSelect={setActiveIndex}
            onTogglePause={() => setIsPaused((value) => !value)}
            onPrevious={goToPrevious}
            onNext={goToNext}
          />

          <div
            ref={viewportRef}
            className="overflow-hidden touch-pan-y"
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
                if (delta > 40) goToNext();
                else if (delta < -40) goToPrevious();
              }
              setIsTouching(false);
            }}
            onTouchCancel={() => setIsTouching(false)}
          >
            <div
              className="flex gap-4 transition-transform duration-500 ease-out will-change-transform"
              style={{
                transform: slideStep > 0 ? `translate3d(-${safeActiveIndex * slideStep}px, 0, 0)` : undefined,
              }}
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                  cardBasis={cardBasis}
                  labels={{
                    challenge: projectsSection.challenge,
                    built: projectsSection.built,
                    outcome: projectsSection.outcome,
                    features: projectsSection.features,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
