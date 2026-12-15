import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { ButtonLink } from "./Button";
import { Container } from "./Container";
import Reveal from "./Reveal";

interface Props {
  lang: Locale;
  title: string;
  text: string;
  buttonLabel: string;
  href: string;
}

export default function SectionCta({ lang, title, text, buttonLabel, href }: Props) {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-saffron-500/20 blur-3xl" aria-hidden />
          <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-gold-500/20 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-[26px] font-semibold leading-tight sm:text-[32px]">{title}</h2>
            <p className="mt-3 text-[15px] text-white/70">{text}</p>
            <div className="mt-7">
              <ButtonLink href={`/${lang}${href}`} variant="primary" size="lg" icon={<ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />}>
                {buttonLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
