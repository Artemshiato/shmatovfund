import { getDictionary, type Figure as FigureData, type Lang } from "@/i18n";
import { PHOTOS } from "@/i18n/photos";
import { Figure } from "@/components/site/Figure";
import { Layout } from "@/components/site/Layout";
import { PageIntro } from "@/components/site/PageIntro";
import type { ReactNode } from "react";

function WorkSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-gold-faint pt-12 md:pt-16 lg:grid lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-3">
        <span className="font-serif text-5xl font-light text-gold/80 md:text-6xl">{number}</span>
      </div>
      <div className="mt-6 min-w-0 lg:col-span-9 lg:mt-0">
        <h2 className="font-serif text-2xl font-medium tracking-[0.08em] text-ink md:text-3xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="mt-6 max-w-2xl space-y-3 text-[15.5px] leading-[1.85] text-ink/85">
      {items.map(line => (
        <p key={line}>{line}</p>
      ))}
    </div>
  );
}

function FlowFigure({ figure, className, imgClassName }: { figure: FigureData; className?: string; imgClassName?: string }) {
  return (
    <Figure
      photo={figure.photo}
      caption={figure.caption}
      className={className}
      imgClassName={imgClassName}
    />
  );
}

export default function Work({ lang }: { lang: Lang }) {
  const { work } = getDictionary(lang);
  const [before, firstStone, after, plaque] = work.mungassa.figures;
  const hospitalPhoto = PHOTOS[work.hospital.figure.photo];

  return (
    <Layout lang={lang} page="work">
      <PageIntro kicker={`03 · ${getDictionary(lang).nav.work}`} title={work.heading} />

      <div className="container space-y-32 md:space-y-40">
        <WorkSection number={work.mungassa.number} title={work.mungassa.title}>
          <Paragraphs items={work.mungassa.paragraphs} />
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <FlowFigure figure={before} />
            <FlowFigure figure={firstStone} />
          </div>
          <FlowFigure
            figure={after}
            className="mt-12"
            imgClassName="mx-auto max-h-[88vh] w-auto max-w-full object-contain"
          />
          <div className="mt-12">
            <FlowFigure figure={plaque} className="w-full md:w-[85%]" />
          </div>
        </WorkSection>

        <WorkSection number={work.vila.number} title={work.vila.title}>
          <Paragraphs items={work.vila.paragraphs} />
          <FlowFigure figure={work.vila.figure} className="mt-12 w-full md:w-[85%]" />
        </WorkSection>

        <WorkSection number={work.library.number} title={work.library.title}>
          <Paragraphs items={work.library.paragraphs} />
          <FlowFigure figure={work.library.figure} className="mt-12 max-w-sm" />
        </WorkSection>

        <WorkSection number={work.education.number} title={work.education.title}>
          <Paragraphs items={work.education.paragraphs} />
        </WorkSection>
      </div>

      {/* 05 — Quelimane hospital: the last project on the page, full screen. */}
      <section className="mt-32 bg-forest text-ivory md:mt-40">
        <div className="container flex min-h-[100svh] flex-col justify-center py-20 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <span className="font-serif text-5xl font-light text-gold/90 md:text-6xl">
                {work.hospital.number}
              </span>
              <h2 className="mt-5 font-serif text-2xl font-medium tracking-[0.08em] md:text-3xl">
                {work.hospital.title}
              </h2>
              <p className="mt-10 font-serif text-3xl italic text-ivory md:text-4xl">
                {work.hospital.lead}
              </p>
              <hr className="mt-8 h-px w-16 border-0 bg-[rgba(214,190,140,0.6)]" />
              <p className="mt-8 max-w-sm text-[15px] leading-[1.8] text-ivory/80">
                {work.hospital.line}
              </p>
            </div>
            <figure className="flex min-w-0 flex-col lg:col-span-8">
              {hospitalPhoto ? (
                <img
                  src={hospitalPhoto}
                  alt={work.hospital.figure.caption}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto block h-auto max-h-[82svh] w-auto max-w-full object-contain"
                />
              ) : null}
              <figcaption className="caption mt-4 !text-ivory/70">
                {work.hospital.figure.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </Layout>
  );
}
