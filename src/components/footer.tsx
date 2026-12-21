"use client";

import { profile } from "@/data";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 py-6">
      <div className="section-shell flex flex-col gap-4 text-sm text-muted-copy sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center">© 2026 {profile.name}.</p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="focus-ring transition hover:text-secondary"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="focus-ring transition hover:text-secondary"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="focus-ring transition hover:text-secondary"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
