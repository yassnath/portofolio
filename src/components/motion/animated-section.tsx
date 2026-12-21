"use client";

import type { PropsWithChildren } from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

type AnimatedSectionProps = PropsWithChildren<{
  id?: string;
  className?: string;
  delay?: number;
}>;

export function AnimatedSection({ id, className, delay = 0, children }: AnimatedSectionProps) {
  const { ref, visible } = useInView<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -64px 0px",
  });

  return (
    <section
      ref={ref}
      id={id}
      style={delay ? { transitionDelay: `${Math.round(delay * 1000)}ms` } : undefined}
      className={cn(
        "scroll-reveal scroll-mt-20 py-5 transition-[opacity,transform] duration-600 ease-out sm:py-9 lg:py-10",
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className,
      )}
    >
      {children}
    </section>
  );
}
