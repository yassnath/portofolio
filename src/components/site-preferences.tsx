"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type PropsWithChildren } from "react";
import { portfolioCopy, type Language, type PortfolioCopy } from "@/data";

export type Theme = "dark" | "light";

type SitePreferencesContextValue = {
  language: Language;
  theme: Theme;
  copy: PortfolioCopy;
  setLanguage: (language: Language) => void;
  setTheme: (theme: Theme) => void;
};

const LANGUAGE_KEY = "portfolio-language";
const LANGUAGE_EVENT = "portfolio-language-change";
const THEME_KEY = "portfolio-theme";
const THEME_EVENT = "portfolio-theme-change";

const SitePreferencesContext = createContext<SitePreferencesContextValue | null>(null);

function subscribeLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANGUAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANGUAGE_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  const stored = window.localStorage.getItem(LANGUAGE_KEY);
  return stored === "in" ? "in" : "en";
}

function getLanguageServerSnapshot(): Language {
  return "en";
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): Theme {
  const stored = window.localStorage.getItem(THEME_KEY);
  return stored === "light" ? "light" : "dark";
}

function getThemeServerSnapshot(): Theme {
  return "dark";
}

export function SitePreferencesProvider({ children }: PropsWithChildren) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageServerSnapshot,
  );
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );

  const setLanguage = useCallback((nextLanguage: Language) => {
    window.localStorage.setItem(LANGUAGE_KEY, nextLanguage);
    window.dispatchEvent(new Event(LANGUAGE_EVENT));
  }, []);

  const setTheme = useCallback((nextTheme: Theme) => {
    window.localStorage.setItem(THEME_KEY, nextTheme);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.documentElement.lang = language === "in" ? "id" : "en";
  }, [language, theme]);

  const value = useMemo<SitePreferencesContextValue>(
    () => ({
      language,
      theme,
      copy: portfolioCopy[language],
      setLanguage,
      setTheme,
    }),
    [language, theme, setLanguage, setTheme],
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
