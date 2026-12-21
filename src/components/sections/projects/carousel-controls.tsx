"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

type CarouselControlsProps = {
  activeIndex: number;
  maxIndex: number;
  isPaused: boolean;
  labels: {
    pause: string;
    play: string;
    previous: string;
    next: string;
  };
  onSelect: (index: number) => void;
  onTogglePause: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

export function CarouselControls({
  activeIndex,
  maxIndex,
  isPaused,
  labels,
  onSelect,
  onTogglePause,
  onPrevious,
  onNext,
}: CarouselControlsProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-0.5" role="group" aria-label="Project slides">
        {Array.from({ length: maxIndex + 1 }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-current={activeIndex === index ? "true" : undefined}
            aria-label={`Slide ${index + 1} of ${maxIndex + 1}`}
            className="focus-ring inline-flex h-8 cursor-pointer items-center justify-center rounded-full px-1"
            onClick={() => onSelect(index)}
          >
            <span
              aria-hidden="true"
              className={`block h-2.5 rounded-full transition-all ${
                activeIndex === index ? "w-8 bg-primary" : "w-2.5 bg-glass-border hover:bg-secondary/70"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="mr-1 hidden text-xs font-medium tabular-nums text-muted-copy sm:inline">
          {activeIndex + 1} / {maxIndex + 1}
        </span>
        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-glass-border bg-surface text-slate-100 transition hover:border-secondary/60 hover:text-secondary"
          onClick={onTogglePause}
          aria-label={isPaused ? labels.play : labels.pause}
        >
          {isPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-glass-border bg-surface text-slate-100 transition hover:border-secondary/60 hover:text-secondary"
          onClick={onPrevious}
          aria-label={labels.previous}
        >
          <ArrowLeft size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-glass-border bg-surface text-slate-100 transition hover:border-secondary/60 hover:text-secondary"
          onClick={onNext}
          aria-label={labels.next}
        >
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
