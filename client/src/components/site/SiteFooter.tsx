import { Link } from "wouter";
import { getDictionary, type Lang } from "@/i18n";
import { AFRICA_FUND_URL, MAISON_URL, YOUTUBE_URL, YOUTUBE_VIDEO_URLS } from "@/i18n/links";
import { pagePath } from "@/lib/routes";
import { Geo } from "./Geo";

export function SiteFooter({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  return (
    <footer className="border-t border-gold-soft bg-paper/70">
      <div className="container grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <p className="font-serif text-lg font-medium uppercase tracking-[0.22em] text-forest">
            Shmatov Family Fund
          </p>
          <p className="mt-6 max-w-md text-[14px] leading-[1.8] text-ink/75">
            {dict.footer.fundingStatement}
          </p>
        </div>

        <div className="lg:col-span-5">
          <Geo groups={dict.geo} className="sm:grid-cols-2 lg:grid-cols-2" />
        </div>

        <div className="flex flex-col items-start gap-3 text-[14px] lg:col-span-2">
          <p className="label !text-[10px] text-stone/90">{dict.footer.links}</p>
          <a
            href={MAISON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-ink/85"
          >
            La Maison Shmatov
          </a>
          <a
            href={AFRICA_FUND_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-ink/85"
          >
            Africa Investment Fund
          </a>
          <Link href={pagePath(lang, "contact")} className="text-link text-ink/85">
            {dict.nav.contact}
          </Link>
          <p className="mt-10 text-[12px] tracking-[0.06em] text-stone">{dict.footer.copyright}</p>
        </div>

        <div className="flex flex-col items-start gap-3 text-[14px] lg:col-span-2">
          <p className="label !text-[10px] text-stone/90">{dict.footer.videoArchiveLabel}</p>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="text-link text-ink/85">
            {dict.footer.youtubeChannelLabel}
          </a>
          <ol className="mt-1 flex flex-col items-start gap-3">
            {YOUTUBE_VIDEO_URLS.map((url, index) => {
              const number = String(index + 1).padStart(2, "0");
              return (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dict.footer.videoLabel} ${number}`}
                    className="text-link text-ink/85"
                  >
                    {dict.footer.videoLabel} {number}
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </footer>
  );
}
