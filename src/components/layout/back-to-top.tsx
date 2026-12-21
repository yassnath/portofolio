"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useSitePreferences } from "@/components/site-preferences";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { language } = useSitePreferences();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#home"
      aria-label={language === "in" ? "Kembali ke atas" : "Back to top"}
      className="focus-ring fixed right-4 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-glass-border bg-surface/90 text-slate-100 shadow-[0_10px_28px_rgba(2,6,23,0.45)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-secondary/60 hover:text-secondary sm:right-6 sm:bottom-6"
    >
      <ArrowUp size={18} aria-hidden="true" />
    </a>
  );
}
