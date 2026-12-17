import { cs, type Dict } from "./cs";
import { en } from "./en";
import { ru } from "./ru";

export type Locale = "cs" | "en" | "ru";
export type { Dict };

export const locales: Locale[] = ["cs", "en", "ru"];
export const defaultLocale: Locale = "cs";

const dictionaries: Record<Locale, Dict> = { cs, en, ru };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}

/** Home page of each locale; the language switcher in the header links here. */
export const homePath: Record<Locale, string> = { cs: "/", en: "/en", ru: "/ru" };

/** Replaces {key} placeholders, e.g. fill("Prvních {trialDays} zdarma", t.values). */
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (m, key: string) => values[key] ?? m);
}
