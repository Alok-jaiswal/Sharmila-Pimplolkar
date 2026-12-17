import Image from "next/image";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { inspirations } from "@/lib/data/inspiration";
import { Container } from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

interface Props {
  lang: Locale;
  dict: Dictionary;
  variant?: "light" | "cream";
}

/** प्रेरणास्थान — the leaders whose legacy guides the Mayor's public service. */
export default function Inspirations({ lang, dict, variant = "cream" }: Props) {
  return (
    <section className={variant === "cream" ? "paper py-20 sm:py-24" : "bg-white py-20 sm:py-24"}>
      <Container>
        <SectionHeading eyebrow={dict.inspiration.eyebrow} title={dict.inspiration.title} lead={dict.inspiration.lead} align="center" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:gap-12">
          {inspirations.map((person, i) => (
            <Reveal key={person.id} delay={i * 0.1} className="h-full">
              <article className="group relative flex h-full flex-col items-center rounded-3xl bg-white p-6 text-center ring-1 ring-ink-100 transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgba(11,31,63,0.4)] sm:p-8">
                <div className="absolute -top-3 h-px w-24 bg-gradient-to-r from-transparent via-gold-400 to-transparent" aria-hidden />
                <div className="relative w-full max-w-[340px]">
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-saffron-400/50 via-gold-400/30 to-transparent opacity-70 blur-sm transition group-hover:opacity-100" aria-hidden />
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-cream-100 to-white ring-2 ring-gold-400/50 shadow-xl">
                    <Image
                      src={person.image}
                      alt={person.imageAlt[lang]}
                      fill
                      sizes="(max-width: 640px) 80vw, 340px"
                      className="object-contain p-2 transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <h3 className="font-display mt-6 text-[22px] font-semibold leading-snug text-navy-900 sm:text-[26px]">{person.name[lang]}</h3>
                <p className={lang === "mr" ? "mt-1.5 text-[13px] font-semibold text-saffron-600" : "mt-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-saffron-600"}>{person.role[lang]}</p>
                <div className="mx-auto mt-4 h-px w-12 bg-gold-400" aria-hidden />
                <p className="mt-4 text-[14px] leading-relaxed text-ink-500 sm:text-[15px]">{person.text[lang]}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
