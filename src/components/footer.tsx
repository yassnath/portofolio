"use client";

import { profile } from "@/data";

export function Footer() {
  return (
    <footer className="border-t border-glass-border py-6">
      <div className="section-shell flex flex-col items-center justify-between gap-2 text-center text-sm text-muted-copy sm:flex-row sm:text-left">
        <p>© 2026 {profile.name}.</p>
        {/*<p>Full-Stack, Mobile &amp; Software Engineer</p>*/}
      </div>
    </footer>
  );
}
