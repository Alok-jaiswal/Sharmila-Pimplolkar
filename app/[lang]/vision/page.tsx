import type { Metadata } from "next";
import Image from "next/image";
import { Info, Compass } from "lucide-react";
import { notFound } from "next/navigation";
import { locales, toDevanagari, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { visionAreas } from "@/lib/data/vision";
import { Container } from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import SectionCta from "@/components/ui/SectionCta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = getDictionary(lang as Locale);
  return buildMetadata({ lang: lang as Locale, path: "/vision", title: dict.vision.title, description: dict.vision.lead, image: "/images/photos/upvan-sunrise.jpg" });
}

export default async function VisionPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const num = (n: number) => (locale === "mr" ? toDevanagari(String(n).padStart(2, "0")) : String(n).padStart(2, "0"));

  return (
    <>
      <PageHero lang={locale} dict={dict} title={dict.vision.title} lead={dict.vision.lead} crumbs={[{ label: dict.nav.vision, path: "/vision" }]} image={{ src: "/images/photos/upvan-sunrise.jpg", alt: "", credit: "Wikimedia Commons (CC0)" }} />

      <section className="py-14 sm:py-16">
        <Container>
          <Reveal className="mb-10 flex gap-3 rounded-2xl border border-violet-200 bg-violet-50 p-4 sm:p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-violet-700" aria-hidden />
            <div>
              <p className="flex items-center gap-2 text-[13.5px] font-semibold text-violet-900">
                <Compass className="h-4 w-4" aria-hidden />
                {dict.vision.note}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-violet-800/90">{dict.works.attributionNote}</p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {visionAreas.map((area, i) => (
                <Reveal key={area.id} delay={(i % 2) * 0.08} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100 transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgba(11,31,63,0.4)]">
                    {area.image ? (
                      <div className="relative aspect-[16/8] overflow-hidden">
                        <Image src={area.image} alt={area.imageAlt?.[locale] ?? ""} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" aria-hidden />
                        <div className="absolute bottom-3 left-4 flex items-center gap-2 text-[11px] text-white/75">{area.imageCredit && <span>{dict.common.photoCredit}: {area.imageCredit[locale]}</span>}</div>
                        <span className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-navy-900 shadow-md backdrop-blur-sm transition group-hover:bg-saffron-500 group-hover:text-white">
                          <Icon name={area.icon} className="h-5 w-5" />
                        </span>
                      </div>
                    ) : (
                      <div className="relative flex aspect-[16/8] items-center justify-center overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950">
                        <span className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-gold-500/20 blur-3xl" aria-hidden />
                        <span className="absolute -bottom-12 -right-8 h-40 w-40 rounded-full bg-saffron-500/20 blur-3xl" aria-hidden />
                        <span className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 text-gold-300 ring-1 ring-white/20 backdrop-blur-sm">
                          <Icon name={area.icon} className="h-9 w-9" />
                        </span>
                        <span className="absolute left-4 top-4 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/80 ring-1 ring-white/15">{dict.vision.note}</span>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-saffron-600">
                        {dict.vision.priorityTitle} {num(i + 1)}
                      </p>
                      <h2 className="font-display mt-2 text-[21px] font-semibold leading-snug text-navy-900">{area.title[locale]}</h2>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-600">{area.text[locale]}</p>
                      <ul className="mt-4 grid gap-2">
                        {area.points.map((p) => (
                          <li key={p.en} className="flex items-start gap-2.5 text-[13.5px] text-ink-600">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden />
                            {p[locale]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <SectionCta lang={locale} title={dict.vision.ctaTitle} text={dict.vision.ctaText} buttonLabel={dict.home.ctaButton} href="/citizen-connect#suggestion" />
    </>
  );
}
