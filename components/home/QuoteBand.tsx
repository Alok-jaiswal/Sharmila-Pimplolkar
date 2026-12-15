import Image from "next/image";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

/** Full-width quote band over an Upvan Lake backdrop. */
export default function QuoteBand({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden py-24 text-white sm:py-32">
      <Image src="/images/photos/upvan-lake.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-navy-950/70" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-transparent to-navy-950/70" aria-hidden />
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="font-display text-[80px] leading-none text-gold-400/70" aria-hidden>
            ”
          </span>
          <p className="font-display -mt-6 text-[24px] italic leading-snug sm:text-[30px]">{dict.meta.taglineSecondary}</p>
          <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-gold-300">{dict.home.heroRole}</p>
          <div className="mx-auto mt-6 h-px w-16 bg-gold-400/70" aria-hidden />
          <p className="mt-6 text-sm text-white/70">{dict.meta.tagline}</p>
        </Reveal>
      </Container>
    </section>
  );
}
