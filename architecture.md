# Architecture — Shmatov Family Fund

## Stack
- Static Cloud Webdev site (web-db-user template, server/database off). `pnpm dev:static` / `pnpm build:static`, output `dist/public`.
- React 19 + Vite + Tailwind 4 + wouter. No backend; no forms that submit anywhere.
- Content is fully data-driven: `client/src/i18n/{types,en,fr,ru,pt,index}.ts`. Every string exists in all four dictionaries; the type checker enforces parity.
- Photo registry: `client/src/i18n/photos.ts` maps brief photo numbers → public paths or `null` (missing → numbered frame).
- Routing (`client/src/lib/routes.ts`): each page has an English path and a language-prefixed path (`/fr/the-family`, `/ru/books`, `/pt/contact`…). `App.tsx` registers all of them.
- `client/public/manus-routes.json` lists every route.

## Design
Style: quiet editorial broadsheet — an archival register, not a brochure.

- **Design Movement**: Modernist editorial print (European literary journals, gallery catalogues); hairline rules, numbered entries, marginal captions.
- **Core Principles**: silence over persuasion; the archive speaks; equal dignity (same portrait size, same cover height); nothing invented.
- **Color Philosophy**: warm ivory paper as ground (light, dry, African heat without decoration); graphite ink for text (sober record); deep forest green for anchors (growth, land, the final screen); muted antique gold only as hairline rules and numerals — a trace, never a luxury signal.
- **Layout Paradigm**: asymmetric editorial columns with wide outer margins; entries numbered with large gold serif numerals in a left margin; full-bleed moments reserved for the opening photo, the hospital and the final screen.
- **Signature Elements**: antique-gold hairline rules; numbered margin entries (01…05, BD/VC/RA); quiet numbered frames for photographs not yet received.
- **Interaction Philosophy**: almost none. Links underline on hover only; language switch is the main interaction; no buttons except the single Amazon link.
- **Animation**: only a slow (1.2s) fade-in of the opening photograph; no scroll effects, no badges.
- **Typography System**: Cormorant Garamond (400/500/600, italic) for headings, numerals and captions; Manrope (300–500) for body copy; letterspaced small caps for navigation and labels. Both support Latin extended and Cyrillic.
- **Brand Essence**: The official record of one family's work in Mozambique — for press, partners and readers — carried by documents rather than promises. Restrained, exact, unhurried.
- **Brand Voice**: declarative, factual, short sentences. "The archive is the proof." "In development." "Funded solely by the family."
- **Wordmark & Logo**: the family's own emblem (Photo 19) presented as a square stamp with a hairline gold border, in the header and on the final screen.
- **Signature Brand Color**: deep forest green `#1F3A2E`.

Tokens: ivory `#F5EFE3`, paper `#FBF8F1`, ink `#2B2A27`, forest `#1F3A2E`, gold `#B49A63`, muted `#6E695F`.
