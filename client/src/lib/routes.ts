import { isLang, type Lang, type RouteKey } from "@/i18n";

export type { RouteKey };

export const ROUTE_PATHS: Record<RouteKey, string> = {
  opening: "/",
  family: "/the-family",
  work: "/the-work",
  books: "/books",
  arc: "/arc-methodology",
  press: "/press-and-archive",
  contact: "/contact",
};

export const NAV_ORDER: RouteKey[] = ["family", "work", "books", "arc", "press", "contact"];

/** Path of a page in a given language. English uses the unprefixed paths. */
export function pagePath(lang: Lang, key: RouteKey): string {
  const base = ROUTE_PATHS[key];
  if (lang === "en") return base;
  return base === "/" ? `/${lang}` : `/${lang}${base}`;
}

/** Resolve the language prefix from a route param; undefined param = English. */
export function resolveLang(param: string | undefined): Lang | null {
  if (param === undefined) return "en";
  return isLang(param) ? param : null;
}
