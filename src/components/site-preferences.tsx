"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type PropsWithChildren } from "react";
import { portfolioCopy, type Language, type PortfolioCopy } from "@/data";

type SitePreferencesContextValue = {
  language: Language;
  copy: PortfolioCopy;
  setLanguage: (language: Language) => void;
};

const STORAGE_KEY = "portfolio-language";
const LANGUAGE_EVENT = "portfolio-language-change";

const SitePreferencesContext = createContext<SitePreferencesContextValue | null>(null);

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANGUAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANGUAGE_EVENT, callback);
  };
}

function getSnapshot(): Language {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "in" ? "in" : "en";
}

function getServerSnapshot(): Language {
  return "en";
}

export function SitePreferencesProvider({ children }: PropsWithChildren) {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLanguage = useCallback((nextLanguage: Language) => {
    window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    window.dispatchEvent(new Event(LANGUAGE_EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.lang = language === "in" ? "id" : "en";
  }, [language]);

  const value = useMemo<SitePreferencesContextValue>(
    () => ({
      language,
      copy: portfolioCopy[language],
      setLanguage,
    }),
    [language, setLanguage],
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
