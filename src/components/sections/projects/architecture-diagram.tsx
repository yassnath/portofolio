"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import type { PortfolioCopy } from "@/data";
import { cn } from "@/lib/utils";

type ArchitectureData = PortfolioCopy["projects"][number]["architecture"];

type ArchitectureDiagramProps = {
  label: string;
  architecture: ArchitectureData;
};

const nodeStyles = [
  "border-blue-500/35 bg-blue-500/10 text-blue-300",
  "border-cyan-400/35 bg-cyan-400/10 text-cyan-200",
  "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
] as const;

export function ArchitectureDiagram({ label, architecture }: ArchitectureDiagramProps) {
  return (
    <div
      className="relative mt-3 overflow-hidden rounded-xl border border-glass-border bg-background/85 p-2.5 sm:p-3"
      aria-label={`${label}: ${architecture.nodes.map((n) => n.name).join(" to ")}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.22) 1px, transparent 0)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      <div className="relative mb-2">
        <span className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-slate-400">
          {label}
        </span>
      </div>

      <div className="relative grid grid-cols-1 items-stretch gap-1 min-[360px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-1.5">
        {architecture.nodes.map((node, index) => (
          <div key={node.name} className="contents">
            <div
              className={cn(
                "flex min-w-0 flex-col justify-center rounded-lg border px-1.5 py-1.5 text-left transition sm:px-2 sm:py-2.5",
                nodeStyles[index % nodeStyles.length],
              )}
            >
              <span className="text-[0.55rem] font-bold uppercase tracking-wider opacity-80 sm:text-[0.58rem]">
                {node.layer}
              </span>
              <span className="mt-0.5 truncate text-[0.64rem] font-bold leading-tight text-slate-50 sm:text-xs">
                {node.name}
              </span>
            </div>

            {index < architecture.nodes.length - 1 ? (
              <div className="flex items-center justify-center text-slate-500" aria-hidden="true">
                <ArrowDown size={11} className="min-[360px]:hidden" />
                <ArrowRight size={11} className="hidden min-[360px]:block sm:h-3 sm:w-3" />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
