import { getDictionary, type Lang } from "@/i18n";
import { PHOTOS } from "@/i18n/photos";
import { Geo } from "@/components/site/Geo";
import { Layout } from "@/components/site/Layout";

export default function Opening({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const photo = PHOTOS.p07;

  return (
    <Layout lang={lang} page="opening" overlayHeader>
      <section className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-forest-deep">
        {photo ? (
          <img
            src={photo}
            alt={dict.opening.caption}
            fetchPriority="high"
            className="opening-fade absolute inset-0 h-full w-full object-cover object-[44%_45%]"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[rgba(20,24,20,0.82)] via-[rgba(20,24,20,0.18)] to-[rgba(20,24,20,0.35)]"
        />

        <div className="absolute inset-x-0 bottom-0">
          <div className="container pb-10 md:pb-14">
            <h1 className="font-serif text-[2.05rem] font-medium leading-tight tracking-[0.14em] text-ivory sm:text-5xl md:text-[3.6rem] md:tracking-[0.18em]">
              {dict.opening.title}
            </h1>
            <p className="mt-4 font-serif text-lg tracking-wide text-ivory/90 md:text-2xl">
              {dict.opening.places}
            </p>
            <hr className="mt-7 h-px border-0 bg-[rgba(214,190,140,0.55)]" />
            <Geo groups={dict.geo} tone="ivory" className="mt-6" />
            <p className="caption mt-6 text-right !text-[12.5px] !text-ivory/65">
              {dict.opening.caption}
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
