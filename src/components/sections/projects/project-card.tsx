"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { PortfolioCopy } from "@/data";
import { getIconTone } from "@/lib/icon-tones";
import { cn } from "@/lib/utils";

type ProjectItem = PortfolioCopy["projects"][number];

type ProjectCardProps = {
  project: ProjectItem;
  index: number;
  cardBasis: string;
  labels: {
    challenge: string;
    built: string;
    outcome: string;
    features: string;
  };
};

export function ProjectCard({ project, index, cardBasis, labels }: ProjectCardProps) {
  const ProjectIcon = project.icon;

  return (
    <article
      className="premium-border group relative flex min-w-0 shrink-0 flex-col overflow-hidden rounded-2xl p-4 transition duration-200 hover:-translate-y-1 hover:border-secondary/45 sm:p-5"
      style={{ flexBasis: cardBasis }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-2.5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-md border border-primary/25 bg-primary/10 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-secondary">
            <span className="tabular-nums text-primary">0{index + 1}</span>
            <span className="min-w-0 break-words">{project.subtitle}</span>
          </div>
          <h3 className="text-lg font-bold leading-snug text-slate-50 sm:text-xl">{project.title}</h3>
        </div>
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition", getIconTone(index))}>
          <ProjectIcon size={18} aria-hidden="true" />
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

      <div className="mt-3.5 grid gap-2.5">
        <CaseStudyBlock label={labels.challenge} text={project.problem} />
        <CaseStudyBlock label={labels.built} text={project.solution} />
        <CaseStudyBlock label={labels.outcome} text={project.impact} />
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-glass-border bg-background/70 px-2.5 py-1 text-xs font-medium text-slate-200"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-4 border-t border-glass-border/70 pt-3.5">
        <p className="mb-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-muted-copy">
          {labels.features}
        </p>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {project.features.slice(0, 4).map((feature) => (
            <div key={feature} className="flex items-start gap-2 text-xs leading-5 text-slate-300">
              <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-success" aria-hidden="true" />
              <span className="min-w-0">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto flex flex-wrap gap-2.5 pt-4">
        {project.links.map((link) => {
          const Icon = link.icon;
          const isExternal = link.href.startsWith("http");
          return (
            <a
              key={`${project.title}-${link.label}`}
              href={link.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer noopener" : undefined}
              className="focus-ring inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-glass-border bg-surface px-3.5 py-2 text-sm font-semibold text-slate-100 transition hover:border-secondary/60 hover:bg-surface-2 hover:text-secondary"
            >
              <Icon size={15} aria-hidden="true" />
              <span>{link.label}</span>
              {isExternal ? <ArrowUpRight size={14} aria-hidden="true" /> : null}
            </a>
          );
        })}
      </div>
    </article>
  );
}

function CaseStudyBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl border border-glass-border bg-background/55 p-3">
      <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-secondary">{label}</p>
      <p className="mt-1 text-xs leading-5 text-muted-copy">{text}</p>
    </div>
  );
}
