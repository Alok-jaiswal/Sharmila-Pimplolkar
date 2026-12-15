import { notFound } from "next/navigation";
import { locales, formatDate, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const LAST_UPDATED = "2026-12-15";

export default async function LegalPage({ params, kind }: { params: Promise<{ lang: string }>; kind: "privacy" | "disclaimer" }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const d = kind === "privacy" ? dict.privacy : dict.disclaimer;
  const navLabel = kind === "privacy" ? dict.footer.privacy : dict.footer.disclaimer;

  return (
    <>
      <PageHero lang={locale} dict={dict} title={d.title} lead={d.intro} crumbs={[{ label: navLabel, path: `/${kind}` }]} />
      <section className="py-14 sm:py-16">
        <Container className="max-w-4xl">
          <Reveal>
            {kind === "privacy" && (
              <p className="mb-6 text-[13px] text-ink-400">
                {dict.privacy.updated} <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED, locale)}</time>
              </p>
            )}
            <div className="space-y-8">
              {d.sections.map((s, i) => (
                <article key={s.h} className="grid gap-3 border-l-2 border-gold-400 pl-5 sm:grid-cols-[200px_1fr] sm:gap-8 sm:border-l-0 sm:border-l-4 sm:pl-6">
                  <h2 className="font-display text-[18px] font-semibold leading-snug text-navy-900">
                    <span className="mr-2 text-saffron-600">{locale === "mr" ? String(i + 1).replace(/\d/g, (x) => "०१२३४५६७८९"[Number(x)]) : i + 1}.</span>
                    {s.h}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-ink-600">{s.p}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
