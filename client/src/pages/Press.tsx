import { getDictionary, type Lang } from "@/i18n";
import { Figure } from "@/components/site/Figure";
import { Layout } from "@/components/site/Layout";
import { PageIntro } from "@/components/site/PageIntro";
import { YoutubeLine } from "@/components/site/YoutubeLine";

export default function Press({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);

  return (
    <Layout lang={lang} page="press">
      <PageIntro kicker={`06 · ${dict.nav.press}`} title={dict.press.heading} />

      <div className="container space-y-28 md:space-y-36">
        {dict.press.items.map(item => (
          <article key={item.number} className="lg:grid lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-9">
              <p className="font-serif text-3xl font-light text-gold">{item.number}</p>
              <h2 className="mt-4 font-serif text-2xl font-medium leading-snug text-ink md:text-[2.1rem]">
                {item.headline}
              </h2>
              {item.translation ? (
                <p className="mt-3 font-serif text-lg italic leading-snug text-stone md:text-xl">
                  {item.translation}
                </p>
              ) : null}
              <div className="mt-10">
                <Figure
                  photo={item.photo}
                  caption={item.caption}
                  className="w-full max-w-5xl"
                  frameClassName="max-w-xl"
                  captionClassName="!text-[15px]"
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="container pt-28">
        <hr className="hairline" />
        <p className="mt-10">
          <YoutubeLine label={dict.press.youtubeLabel} />
        </p>
      </div>
    </Layout>
  );
}
