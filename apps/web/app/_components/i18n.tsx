"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { EN_DICT } from "./i18n/en";
import { ES_DICT } from "./i18n/es";

export type Locale = "en" | "es";

const STORAGE_KEY = "aeroeve.locale";
const DICTIONARIES = { en: EN_DICT, es: ES_DICT } as const;

type Dictionary = (typeof DICTIONARIES)["en"] | (typeof DICTIONARIES)["es"];

interface LocaleContextValue {
  readonly locale: Locale;
  readonly setLocale: (next: Locale) => void;
  readonly t: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { readonly children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") {
      setLocaleState(saved);
      return;
    }
    const browserLang = (window.navigator.languages?.[0] ?? window.navigator.language ?? "en").toLowerCase();
    if (browserLang.startsWith("es")) {
      setLocaleState("es");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: DICTIONARIES[locale],
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return { locale: "en", setLocale: () => {}, t: DICTIONARIES.en };
  }
  return ctx;
}

export function LocaleToggle({ className }: { readonly className?: string }) {
  const { locale, setLocale } = useLocale();
  return (
    <div
      aria-label="Language selector"
      className={cn(
        "inline-flex h-8 items-center border border-[#232C3B] bg-[#111620] font-mono text-[11px] font-semibold",
        className,
      )}
      role="group"
    >
      {(["en", "es"] as const).map((code) => (
        <button
          aria-pressed={locale === code}
          className={cn(
            "h-full cursor-pointer px-2.5 uppercase transition-colors",
            locale === code ? "bg-white text-[#0B0E14]" : "text-[#94A3B8] hover:text-white",
          )}
          key={code}
          onClick={() => setLocale(code)}
          type="button"
        >
          {code}
        </button>
      ))}
    </div>
  );
}
