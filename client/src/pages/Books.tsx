import { getDictionary, type Lang } from "@/i18n";
import { AMAZON_URL } from "@/i18n/links";
import { Figure } from "@/components/site/Figure";
import { Layout } from "@/components/site/Layout";
import { PageIntro } from "@/components/site/PageIntro";
import { YoutubeLine } from "@/components/site/YoutubeLine";

export default function Books({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const [first, ...others] = dict.books.items;

  return (
    <Layout lang={lang} page="books">
      <PageIntro kicker={`04 · ${dict.nav.books}`} title={dict.books.heading} />

      {/* Book One: larger than the others. The only button on the site. */}
      <section className="container">
        <article className="mx-auto flex max-w-md flex-col items-center text-center">
          <span className="font-serif text-3xl font-light text-gold">{first.number}</span>
          <Figure
            photo={first.photo}
            mode="box"
            eager
            className="mt-6 w-full items-center"
            frameClassName="h-[52vh] md:h-[64vh]"
          />
          <div className="mt-8 space-y-1.5">
            {first.titles.map(title => (
              <p key={title} className="font-serif text-[1.6rem] leading-snug text-ink md:text-[1.85rem]">
                {title}
              </p>
            ))}
          </div>
          {first.buyLabel ? (
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="label mt-10 inline-block border border-forest px-10 py-3.5 text-forest transition-colors duration-200 hover:bg-forest hover:text-ivory"
            >
              {first.buyLabel}
            </a>
          ) : null}
        </article>
      </section>

      {/* Books Two to Five on one clean baseline, at the same height. */}
      <section className="container mt-28 md:mt-36">
        <hr className="hairline" />
        <div className="mt-16 flex flex-wrap items-start justify-center gap-x-10 gap-y-16 sm:gap-x-14">
          {others.map(book => (
            <div key={book.number} className="flex w-[42vw] max-w-[200px] min-w-[150px] flex-col">
              <span className="font-serif text-2xl font-light text-gold">{book.number}</span>
              <Figure photo={book.photo} mode="box" frameClassName="mt-4 aspect-[3/4.4] w-full" />
              <div className="mt-5 space-y-1.5">
                {book.titles.map(title => (
                  <p key={title} className="font-serif text-[17px] leading-snug text-ink">
                    {title}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mt-32 md:mt-44">
        <div className="mx-auto max-w-2xl text-center">
          <hr className="hairline-strong mx-auto w-16" />
          <div className="mt-12 space-y-5 font-serif text-[1.3rem] leading-[1.6] text-ink md:text-[1.5rem]">
            {dict.books.statement.map(line => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="mt-16">
            <YoutubeLine label={dict.books.youtubeLabel} />
          </p>
        </div>
      </section>
    </Layout>
  );
}
