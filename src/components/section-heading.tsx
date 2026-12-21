import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-4 max-w-3xl sm:mb-6", className)}>
      <div className="mb-3 flex items-center gap-3">
        <p className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-secondary sm:text-xs sm:tracking-[0.24em]">{eyebrow}</p>
        <span className="gradient-rail h-px flex-1 opacity-60" aria-hidden="true" />
      </div>
      <h2 className="text-balance text-[1.4rem] font-bold leading-tight text-slate-50 sm:text-4xl">{title}</h2>
      {description ? <p className="mobile-justify mt-3 text-[0.94rem] leading-7 text-muted-copy sm:mt-4 sm:text-lg">{description}</p> : null}
    </div>
  );
}
