import { getDictionary, type Lang } from "@/i18n";
import { Geo } from "@/components/site/Geo";
import { Layout } from "@/components/site/Layout";
import { PageIntro } from "@/components/site/PageIntro";
import { StampLogo } from "@/components/site/StampLogo";

export default function Contact({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);

  return (
    <Layout lang={lang} page="contact">
      <PageIntro kicker={`07 · ${dict.nav.contact}`} title={dict.contact.heading} />

      <section className="container">
        <p className="max-w-3xl font-serif text-[1.75rem] leading-[1.35] text-forest sm:text-3xl md:text-[2.6rem]">
          {dict.contact.line}
        </p>
        {/*
          No fund email address has been supplied, so no form is built (a form
          that delivers nowhere is forbidden). The address will be shown here as
          text once it is provided.
        */}
      </section>

      <section className="mt-32 border-t border-gold-faint bg-paper/60 md:mt-40">
        <div className="container flex min-h-[92svh] flex-col items-center justify-center py-24 text-center">
          <StampLogo size="lg" />
          <p className="mt-10 font-serif text-[1.65rem] font-medium uppercase leading-tight tracking-[0.16em] text-ink sm:text-4xl md:text-5xl md:tracking-[0.2em]">
            {dict.opening.title}
          </p>
          <hr className="hairline-strong mt-10 w-20" />
          <Geo groups={dict.geo} className="mt-10 w-full max-w-5xl text-left" />
          <p className="mt-14 font-serif text-xl italic text-forest md:text-2xl">
            {dict.contact.finalPlaces}
          </p>
        </div>
      </section>
    </Layout>
  );
}
