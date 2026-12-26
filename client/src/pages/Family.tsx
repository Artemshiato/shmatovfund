import { getDictionary, type Lang, type PhotoId } from "@/i18n";
import { Figure } from "@/components/site/Figure";
import { Layout } from "@/components/site/Layout";
import { PageIntro } from "@/components/site/PageIntro";
import { cn } from "@/lib/utils";

/** Photos 2–5 in the brief's order: Marina, Artem, Elena, Anita. */
const MEMBER_PHOTOS: PhotoId[] = ["p02", "p03", "p04", "p05"];

export default function Family({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const closing = dict.family.closing.join(" ");

  return (
    <Layout lang={lang} page="family">
      <PageIntro kicker={`02 · ${dict.nav.family}`} title={dict.family.heading} />

      <section className="container">
        <div className="grid gap-x-14 gap-y-24 md:grid-cols-2 md:gap-y-28">
          {dict.family.members.map((member, index) => (
            <article key={member.number} className="flex min-w-0 flex-col">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-3xl font-light text-gold">{member.number}</span>
              </div>
              <Figure
                photo={MEMBER_PHOTOS[index]}
                mode="box"
                eager={index === 0}
                frameClassName="mt-5 aspect-[4/5] w-full bg-sand/70"
              />
              <h2 className="mt-8 font-serif text-2xl font-medium tracking-[0.12em] text-ink md:text-[1.75rem]">
                {member.name}
              </h2>
              <p className="label mt-2 text-gold">{member.role}</p>
              <div className="mt-6 max-w-xl space-y-3.5 text-[15px] leading-[1.85] text-ink/85">
                {member.bio.map((line, lineIndex) => {
                  const last = lineIndex === member.bio.length - 1;
                  const short = line.length < 30;
                  return (
                    <p
                      key={line}
                      className={cn(
                        last && short && "pt-2 font-serif text-2xl italic text-forest",
                      )}
                    >
                      {line}
                    </p>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container py-28 md:py-40">
        <hr className="hairline-strong mx-auto w-16" />
        <blockquote className="mx-auto mt-12 max-w-4xl text-center font-serif text-[1.75rem] italic leading-[1.3] text-forest sm:text-4xl md:text-[2.75rem]">
          {closing}
        </blockquote>
        <hr className="hairline-strong mx-auto mt-12 w-16" />
      </section>
    </Layout>
  );
}
