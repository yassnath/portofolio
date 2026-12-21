"use client";

import { useEffect, useMemo, useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

type CountUpProps = {
  value: string;
  duration?: number;
  className?: string;
};

const NUMBER_PATTERN = /^([^\d.-]*)(\d+(?:\.\d+)?)(.*)$/;

export function CountUp({ value, duration = 1100, className }: CountUpProps) {
  const { ref, visible } = useInView<HTMLSpanElement>({
    threshold: 0.25,
    rootMargin: "0px 0px -24px 0px",
  });
  const reduceMotion = useReducedMotion();

  const parsed = useMemo(() => {
    const match = NUMBER_PATTERN.exec(value.trim());
    if (!match) return null;

    const [, prefix, numText, suffix] = match;
    const target = Number.parseFloat(numText);
    const decimalPart = numText.split(".")[1];
    const decimals = decimalPart ? decimalPart.length : 0;

    return { prefix, target, decimals, suffix };
  }, [value]);

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!parsed || !visible || reduceMotion) return;

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(parsed.target * eased);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [duration, parsed, reduceMotion, visible]);

  if (!parsed) {
    return <span className={className}>{value}</span>;
  }

  const displayedNumber = reduceMotion
    ? parsed.target.toFixed(parsed.decimals)
    : visible
      ? current.toFixed(parsed.decimals)
      : (0).toFixed(parsed.decimals);

  return (
    <span ref={ref} className={cn("tabular-nums", className)} aria-label={value}>
      <span aria-hidden="true">
        {parsed.prefix}
        {displayedNumber}
        {parsed.suffix}
      </span>
    </span>
  );
}
