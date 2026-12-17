import fr from "@/dictionaries/fr.json";
import en from "@/dictionaries/en.json";
import type { Locale } from "./config";

export * from "./config";

// fr.json is the reference: en.json must have the same shape (checked by tsc).
export type Dictionary = typeof fr;

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
