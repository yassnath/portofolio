"use client";

import { createContext, useContext, useEffect, useMemo, useState, type PropsWithChildren } from "react";
import { portfolioCopy, type Language, type PortfolioCopy } from "@/lib/portfolio";

type SitePreferencesContextValue = {
  language: Language;
  copy: PortfolioCopy;
  setLanguage: (language: Language) => void;
};

const SitePreferencesContext = createContext<SitePreferencesContextValue | null>(null);

export function SitePreferencesProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const storedLanguage = window.localStorage.getItem("portfolio-language");

      if (storedLanguage === "en" || storedLanguage === "in") {
        setLanguage(storedLanguage);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.lang = language === "in" ? "id" : "en";
    window.localStorage.setItem("portfolio-language", language);
  }, [language]);

  const value = useMemo<SitePreferencesContextValue>(
    () => ({
      language,
      copy: portfolioCopy[language],
      setLanguage,
    }),
    [language],
  );

  return <SitePreferencesContext.Provider value={value}>{children}</SitePreferencesContext.Provider>;
}

export function useSitePreferences() {
  const context = useContext(SitePreferencesContext);

  if (!context) {
    throw new Error("useSitePreferences must be used within SitePreferencesProvider");
  }

  return context;
}
