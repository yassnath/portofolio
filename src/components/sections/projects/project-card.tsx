"use client";

import type { PortfolioCopy } from "@/data";
import { getIconTone } from "@/lib/icon-tones";
import { cn } from "@/lib/utils";
import { ArchitectureDiagram } from "./architecture-diagram";

type ProjectItem = PortfolioCopy["projects"][number];

type ProjectCardProps = {
  project: ProjectItem;
  index: number;
  cardBasis: string;
  labels: {
    challenge: string;
    built: string;
    architectureLabel: string;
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
        <div className="min-w-0 flex-1">
          <div className="mb-2 inline-flex max-w-full items-center gap-1.5 rounded-md border border-primary/25 bg-primary/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-secondary sm:text-[0.68rem]">
            <span className="shrink-0 tabular-nums text-primary">0{index + 1}</span>
            <span className="truncate">{project.subtitle}</span>
          </div>
          <h3 className="text-lg font-bold leading-snug text-slate-50 sm:text-xl">{project.title}</h3>
        </div>
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition", getIconTone(index))}>
          <ProjectIcon size={18} aria-hidden="true" />
        </div>
      </div>

      <ArchitectureDiagram label={labels.architectureLabel} architecture={project.architecture} />

      <p className="mobile-justify mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

      <div className="mt-3 grid gap-2">
        <CaseStudyBlock label={labels.challenge} text={project.problem} />
        <CaseStudyBlock label={labels.built} text={project.solution} />
      </div>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-3.5">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-glass-border bg-background/70 px-2.5 py-1 text-xs font-medium text-slate-200"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

function CaseStudyBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl border border-glass-border bg-background/55 p-2.5 sm:p-3">
      <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-secondary">{label}</p>
      <p className="mobile-justify mt-1 text-xs leading-5 text-muted-copy">{text}</p>
    </div>
  );
}
