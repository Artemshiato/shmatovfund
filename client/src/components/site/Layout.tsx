import { useEffect, type ReactNode } from "react";
import { getDictionary, HTML_LANG, type Lang, type RouteKey } from "@/i18n";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface LayoutProps {
  lang: Lang;
  page: RouteKey;
  children: ReactNode;
  overlayHeader?: boolean;
}

export function Layout({ lang, page, children, overlayHeader }: LayoutProps) {
  const dict = getDictionary(lang);

  useEffect(() => {
    document.title = dict.metaTitle[page];
    document.documentElement.lang = HTML_LANG[lang];
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", dict.description[page]);
    window.scrollTo(0, 0);
  }, [dict, page, lang]);

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <SiteHeader lang={lang} current={page} overlay={overlayHeader} />
      <main className="flex-1">{children}</main>
      <SiteFooter lang={lang} />
    </div>
  );
}
