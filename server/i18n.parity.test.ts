import { describe, expect, it } from "vitest";
import { DICTIONARIES, LANGS, isLang } from "../client/src/i18n/index";
import { PHOTOS } from "../client/src/i18n/photos";
import { NAV_ORDER, ROUTE_PATHS, pagePath, resolveLang } from "../client/src/lib/routes";

/** Structural fingerprint: same keys and array lengths in every language. */
function shape(value: unknown): unknown {
  if (value === null) return "string"; // nullable translations still count as text
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([key]) => key !== "lang")
        .map(([key, inner]) => [key, shape(inner)]),
    );
  }
  return typeof value;
}

const FORBIDDEN = [
  "philanthropic empire",
  "royal",
  "unmatched",
  "saviour",
  "savior",
  "heart",
  "wings",
  "soul",
  "saving lives",
  "giving hope",
];

describe("language parity", () => {
  it("has EN / FR / RU / PT in this order", () => {
    expect(LANGS).toEqual(["en", "fr", "ru", "pt"]);
  });

  it.each(LANGS.filter(lang => lang !== "en"))("mirrors the English structure (%s)", lang => {
    expect(shape(DICTIONARIES[lang as "fr"])).toEqual(shape(DICTIONARIES.en));
  });

  it("keeps the eight geography groups in every language", () => {
    for (const lang of LANGS) {
      const geo = DICTIONARIES[lang].geo;
      expect(geo).toHaveLength(8);
      expect(geo[0].region.length).toBeGreaterThan(0);
      expect(geo[0].places.length).toBeGreaterThan(0);
    }
  });

  it("references only known photographs", () => {
    const known = Object.keys(PHOTOS);
    for (const lang of LANGS) {
      const d = DICTIONARIES[lang];
      d.work.mungassa.figures.forEach(f => expect(known).toContain(f.photo));
      expect(known).toContain(d.work.vila.figure.photo);
      expect(known).toContain(d.work.library.figure.photo);
      expect(known).toContain(d.work.hospital.figure.photo);
      d.books.items.forEach(b => expect(known).toContain(b.photo));
      d.press.items.forEach(p => expect(known).toContain(p.photo));
    }
  });

  it("gives Book One, and only Book One, the Amazon button", () => {
    for (const lang of LANGS) {
      const items = DICTIONARIES[lang].books.items;
      expect(items).toHaveLength(5);
      expect(items.filter(b => b.buyLabel).map(b => b.number)).toEqual(["01"]);
    }
  });

  it("avoids forbidden descriptive words; 'Charity' only inside the official name", () => {
    for (const lang of LANGS) {
      const text = JSON.stringify(DICTIONARIES[lang])
        .toLowerCase()
        .replaceAll("nia safi charity foundation", "")
        .replaceAll("philanthropic", "ok");
      for (const word of FORBIDDEN) {
        expect(text, `${lang}: ${word}`).not.toContain(word);
      }
      expect(text).not.toContain("charity");
      expect(text).not.toContain("donation button");
    }
  });
});

describe("routes", () => {
  it("has a prefixed route for every page in every language", () => {
    expect(NAV_ORDER).toHaveLength(6);
    expect(pagePath("en", "family")).toBe("/the-family");
    expect(pagePath("fr", "family")).toBe("/fr/the-family");
    expect(pagePath("ru", "opening")).toBe("/ru");
    expect(pagePath("pt", "contact")).toBe("/pt/contact");
    for (const key of Object.values(ROUTE_PATHS)) expect(key.startsWith("/")).toBe(true);
  });

  it("resolves language prefixes and rejects unknown ones", () => {
    expect(resolveLang(undefined)).toBe("en");
    expect(resolveLang("ru")).toBe("ru");
    expect(resolveLang("de")).toBeNull();
    expect(isLang("pt")).toBe(true);
  });
});
