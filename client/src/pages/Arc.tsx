import { Link } from "wouter";
import { getDictionary, type ArcCode, type Lang } from "@/i18n";
import { Layout } from "@/components/site/Layout";
import { PageIntro } from "@/components/site/PageIntro";
import { pagePath } from "@/lib/routes";

function CodeGrid({ items }: { items: ArcCode[] }) {
  return (
    <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
      {items.map(item => (
        <div key={item.code} className="border-t border-gold-faint pt-8">
          <p className="font-serif text-5xl font-light leading-none text-gold">{item.code}</p>
          <p className="label mt-5 text-forest">{item.name}</p>
          <p className="mt-5 text-[15px] leading-[1.85] text-ink/85">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="font-serif text-2xl font-medium tracking-[0.06em] text-ink md:text-3xl">
      {children}
    </h2>
  );
}

export default function Arc({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const arc = dict.arc;

  return (
    <Layout lang={lang} page="arc">
      <PageIntro
        kicker={`05 · ${dict.nav.arc}`}
        title={arc.title}
        subtitle={arc.subtitle}
        support={arc.support}
      />

      <section className="container">
        <div className="max-w-3xl space-y-6 font-serif text-xl leading-[1.7] text-ink/90 md:text-[1.4rem]">
          {arc.intro.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-32 md:mt-40">
          <SectionTitle>{arc.statusesHeading}</SectionTitle>
          <CodeGrid items={arc.statuses} />
        </div>

        <div className="mt-32 md:mt-40">
          <SectionTitle>{arc.contoursHeading}</SectionTitle>
          <CodeGrid items={arc.contours} />
        </div>

        <div className="mt-32 md:mt-40">
          <SectionTitle>{arc.cycleHeading}</SectionTitle>
          <ol className="mt-12 grid gap-x-16 md:grid-cols-2">
            {arc.steps.map((step, index) => (
              <li
                key={step}
                className="flex items-baseline gap-6 border-t border-gold-faint py-6 text-[16px] leading-relaxed text-ink/90"
              >
                <span className="w-8 shrink-0 font-serif text-xl text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-32 md:py-48">
        <p className="container mx-auto max-w-4xl text-center font-serif text-[2rem] italic leading-[1.25] text-forest sm:text-4xl md:text-5xl">
          {arc.centred}
        </p>
      </section>

      <section className="container">
        <SectionTitle>{arc.researchHeading}</SectionTitle>
        <ul className="mt-10 max-w-2xl space-y-4 text-[15.5px] leading-[1.8] text-ink/85">
          {arc.research.map(line => (
            <li key={line} className="flex gap-5">
              <span aria-hidden="true" className="mt-[0.7em] block h-px w-6 shrink-0 bg-gold" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="container pt-32 md:pt-40">
        <hr className="hairline" />
        <p className="mt-12">
          <Link href={pagePath(lang, "contact")} className="text-link font-serif text-xl italic text-forest md:text-2xl">
            {arc.course}
          </Link>
        </p>
      </section>
    </Layout>
  );
}
