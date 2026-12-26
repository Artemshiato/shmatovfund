import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface PageIntroProps {
  kicker: string;
  title: ReactNode;
  subtitle?: string;
  support?: string;
  className?: string;
}

export function PageIntro({ kicker, title, subtitle, support, className }: PageIntroProps) {
  return (
    <section className={cn("container pb-14 pt-16 md:pb-20 md:pt-28", className)}>
      <p className="label text-gold">{kicker}</p>
      <h1 className="mt-5 max-w-5xl font-serif text-[2.35rem] font-medium leading-[1.06] tracking-tight text-ink sm:text-5xl md:text-6xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-6 max-w-3xl font-serif text-2xl italic text-forest md:text-3xl">
          {subtitle}
        </p>
      ) : null}
      {support ? <p className="mt-4 text-[14px] text-stone">{support}</p> : null}
      <hr className="hairline mt-12 md:mt-14" />
    </section>
  );
}
