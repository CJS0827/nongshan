import en from "./dictionaries/en";
import ms from "./dictionaries/ms";
import zh, { type Dictionary } from "./dictionaries/zh";
import type { Locale } from "./config";

export * from "./config";
export type { Dictionary };

const DICTIONARIES: Record<Locale, Dictionary> = { zh, en, ms };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
