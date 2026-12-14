import { createContext, useContext, useMemo, useState } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { blocksClient } from "../blocks/client";
import { defaultDictionary } from "./dictionary";
import type { TranslationKey } from "./dictionary";

type Dictionary = Record<string, string>;
export type LocalizationLanguage = { code: string; isDefault: boolean; name: string };
type LocalizationValue = {
  language: string;
  languages: LocalizationLanguage[];
  setLanguage: (language: string) => void;
  t: (key: TranslationKey, fallback?: string) => string;
};

const LocalizationContext = createContext<LocalizationValue | undefined>(undefined);
const LANGUAGE_KEY = "blocks-app:language";
// This app's words live in its own module only: the shared module `common` is used by every
// app of the project and their words overwrite each other's.
const MODULES = ["app-0ca8b49c"];

// The project's languages, as this app offers them: one language, called by its own name.
export const APP_LANGUAGES: LocalizationLanguage[] = [{ code: "en-US", isDefault: true, name: "English" }];

export function LocalizationProvider({ children }: { children: ReactNode }) {
  const [languageOverride, setLanguageOverride] = useState(() => localStorage.getItem(LANGUAGE_KEY) ?? "");

  const language = useMemo(() => {
    const chosen = APP_LANGUAGES.find((entry) => entry.code === languageOverride);
    return chosen?.code ?? APP_LANGUAGES[0]!.code;
  }, [languageOverride]);

  function setLanguage(next: string) {
    localStorage.setItem(LANGUAGE_KEY, next);
    setLanguageOverride(next);
  }

  const moduleQueries = useQueries({
    queries: MODULES.map((moduleName) => ({
      queryFn: () => blocksClient.localization.translations(moduleName, language),
      queryKey: ["i18n", "translations", language, moduleName],
      staleTime: 5 * 60_000
    }))
  });

  const cloudDictionary = useMemo<Dictionary>(() => {
    const merged: Dictionary = {};
    moduleQueries.forEach((query) => {
      for (const [key, value] of Object.entries(query.data ?? {})) {
        merged[key] = value;
      }
    });
    return merged;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleQueries.map((query) => query.dataUpdatedAt).join()]);

  const value = useMemo<LocalizationValue>(() => ({
    language,
    languages: APP_LANGUAGES,
    setLanguage,
    t: (key, fallback) => {
      const cloud = cloudDictionary[key];
      return cloud && !cloud.trim().startsWith("[") ? cloud : defaultDictionary[key] ?? fallback ?? key;
    }
  }), [cloudDictionary, language]);

  return <LocalizationContext.Provider value={value}>{children}</LocalizationContext.Provider>;
}

export function useT() {
  const context = useContext(LocalizationContext);
  if (!context) throw new Error("useT must be used within LocalizationProvider");
  return context;
}
