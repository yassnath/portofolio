"use client";

import type { CSSProperties } from "react";
import { ArrowDownRight, Mail } from "lucide-react";
import { useSitePreferences } from "@/components/site-preferences";
import { Button } from "@/components/ui/button";
import { HeroSnapshot } from "./hero/hero-snapshot";

export function HeroSection() {
  const { copy } = useSitePreferences();
  const { hero } = copy;

  return (
    <section
      id="home"
      className="section-shell flex scroll-mt-20 items-start pt-[4.5rem] pb-4 sm:pt-[4.75rem] sm:pb-6 lg:pt-[5.15rem] lg:pb-7"
    >
      <div className="hero-frame premium-border grid w-full grid-cols-1 items-start gap-6 p-4 sm:p-6 md:p-7 lg:grid-cols-[minmax(0,1.06fr)_minmax(380px,0.94fr)] lg:gap-8 xl:p-8">
        <div className="min-w-0 lg:pt-2">
          <h1
            style={{ "--delay": "70ms" } as CSSProperties}
            className="motion-fade-up text-balance text-[clamp(1.7rem,3.4vw,3.15rem)] font-extrabold leading-[1.1] tracking-tight text-slate-50"
          >
            {hero.title}
          </h1>

          <p
            style={{ "--delay": "140ms" } as CSSProperties}
            className="motion-fade-up mobile-justify mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-muted-copy sm:mt-5 sm:text-[1.06rem]"
          >
            {hero.description}
          </p>

          <div
            style={{ "--delay": "220ms" } as CSSProperties}
            className="motion-fade-up mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3"
          >
            <Button href="#projects" className="w-full sm:w-auto">
              {hero.primaryCta}
              <ArrowDownRight size={17} aria-hidden="true" />
            </Button>
            <Button href="#contact" variant="secondary" className="w-full sm:w-auto">
              <Mail size={17} aria-hidden="true" />
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        <HeroSnapshot hero={hero} />
      </div>
    </section>
  );
}
