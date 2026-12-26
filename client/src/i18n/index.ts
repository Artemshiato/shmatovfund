import en from "./en";
import fr from "./fr";
import pt from "./pt";
import ru from "./ru";
import { LANGS, type Dictionary, type Lang } from "./types";

export const DICTIONARIES: Record<Lang, Dictionary> = { en, fr, ru, pt };

export const LANG_LABELS: Record<Lang, string> = { en: "EN", fr: "FR", ru: "RU", pt: "PT" };

export const HTML_LANG: Record<Lang, string> = {
  en: "en-GB",
  fr: "fr",
  ru: "ru",
  pt: "pt-MZ",
};

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && (LANGS as string[]).includes(value);
}

export function getDictionary(lang: Lang): Dictionary {
  return DICTIONARIES[lang];
}

export * from "./types";
