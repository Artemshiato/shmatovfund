import { Fragment, useEffect, useState } from "react";
import { Link } from "wouter";
import { getDictionary, HTML_LANG, LANG_LABELS, LANGS, type Lang, type RouteKey } from "@/i18n";
import { NAV_ORDER, pagePath } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { StampLogo } from "./StampLogo";

function LangSwitch({
  lang,
  current,
  overlay,
  className,
  onNavigate,
}: {
  lang: Lang;
  current: RouteKey;
  overlay?: boolean;
  className?: string;
  onNavigate?: () => void;
}) {
  const dict = getDictionary(lang);
  return (
    <nav
      aria-label={dict.header.language}
      className={cn("label flex items-center gap-1.5 !text-[11px] !tracking-[0.16em]", className)}
    >
      {LANGS.map((code, index) => {
        const active = code === lang;
        return (
          <Fragment key={code}>
            {index > 0 ? (
              <span className={overlay ? "text-ivory/40" : "text-stone/50"} aria-hidden="true">
                /
              </span>
            ) : null}
            <Link
              href={pagePath(code, current)}
              hrefLang={HTML_LANG[code]}
              onClick={onNavigate}
              aria-current={active ? "true" : undefined}
              className={cn(
                "border-b pb-px transition-colors",
                active
                  ? overlay
                    ? "border-gold text-ivory"
                    : "border-gold text-forest"
                  : cn(
                      "border-transparent",
                      overlay ? "text-ivory/65 hover:text-ivory" : "text-ink/55 hover:text-ink",
                    ),
              )}
            >
              {LANG_LABELS[code]}
            </Link>
          </Fragment>
        );
      })}
    </nav>
  );
}

interface SiteHeaderProps {
  lang: Lang;
  current: RouteKey;
  /** Overlay header on the opening screen: light type over the photograph. */
  overlay?: boolean;
}

export function SiteHeader({ lang, current, overlay }: SiteHeaderProps) {
  const dict = getDictionary(lang);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [lang, current]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "z-40 w-full",
        overlay ? "absolute inset-x-0 top-0 text-ivory" : "relative border-b border-gold-faint",
      )}
    >
      <div className="container flex h-20 items-center justify-between gap-8 md:h-24">
        <Link
          href={pagePath(lang, "opening")}
          aria-label={dict.header.home}
          className="shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <StampLogo />
        </Link>

        <nav aria-label={dict.header.menu} className="hidden items-center gap-7 xl:flex">
          {NAV_ORDER.map(key => {
            const active = key === current;
            return (
              <Link
                key={key}
                href={pagePath(lang, key)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "nav-link",
                  active
                    ? overlay
                      ? "border-gold text-ivory"
                      : "border-gold text-forest"
                    : overlay
                      ? "text-ivory/80 hover:text-ivory"
                      : "text-ink/75 hover:text-forest",
                )}
              >
                {dict.nav[key]}
              </Link>
            );
          })}
        </nav>

        <LangSwitch lang={lang} current={current} overlay={overlay} className="hidden xl:flex" />

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={dict.header.menu}
          aria-expanded={open}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] xl:hidden"
        >
          <span className="block h-px w-6 bg-current" />
          <span className="block h-px w-6 bg-current" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ivory text-ink xl:hidden">
          <div className="container flex h-20 items-center justify-between md:h-24">
            <StampLogo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={dict.header.close}
              className="flex h-11 w-11 items-center justify-center"
            >
              <span className="relative block h-6 w-6">
                <span className="absolute left-0 top-1/2 block h-px w-6 rotate-45 bg-ink" />
                <span className="absolute left-0 top-1/2 block h-px w-6 -rotate-45 bg-ink" />
              </span>
            </button>
          </div>
          <nav aria-label={dict.header.menu} className="container flex flex-1 flex-col pt-10">
            {NAV_ORDER.map((key, index) => {
              const active = key === current;
              return (
                <Link
                  key={key}
                  href={pagePath(lang, key)}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-baseline gap-5 border-t border-gold-faint py-5 font-serif text-3xl transition-colors sm:text-4xl",
                    active ? "text-forest" : "text-ink hover:text-forest",
                  )}
                >
                  <span className="font-sans text-[11px] tracking-[0.2em] text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {dict.nav[key]}
                </Link>
              );
            })}
            <div className="border-t border-gold-faint py-8">
              <LangSwitch lang={lang} current={current} onNavigate={() => setOpen(false)} />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
