"use client";

import type { CSSProperties, PropsWithChildren } from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

type RevealArticleProps = PropsWithChildren<{
  id?: string;
  className?: string;
  delay?: number;
  direction?: "up" | "left";
  hover?: boolean;
  style?: CSSProperties;
}>;

export function RevealArticle({
  id,
  children,
  className,
  delay = 0,
  direction = "up",
  hover = false,
  style,
}: RevealArticleProps) {
  const { ref, visible } = useInView<HTMLElement>({
    threshold: 0.1,
    rootMargin: "0px 0px -48px 0px",
  });

  const hiddenTransform = direction === "left" ? "-translate-x-5" : "translate-y-5";

  return (
    <article
      ref={ref}
      id={id}
      style={{
        ...style,
        ...(delay ? { transitionDelay: `${Math.round(delay * 1000)}ms` } : {}),
      }}
      className={cn(
        "reveal-card transition-[opacity,transform] duration-500 ease-out",
        direction === "left" && "reveal-left",
        hover && "hover:-translate-y-1",
        visible ? "translate-x-0 translate-y-0 opacity-100" : `${hiddenTransform} opacity-0`,
        className,
      )}
    >
      {children}
    </article>
  );
}
