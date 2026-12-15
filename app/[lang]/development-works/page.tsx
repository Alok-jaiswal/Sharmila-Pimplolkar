import type { Metadata } from "next";
import { Info } from "lucide-react";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionCta from "@/components/ui/SectionCta";
import WorksList from "@/components/works/WorksList";
import { Suspense } from "react";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = getDictionary(lang as Locale);
  return buildMetadata({ lang: lang as Locale, path: "/development-works", title: dict.works.title, description: dict.works.lead, image: "/images/photos/vehicles.jpg" });
}

export default async function WorksPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const { works } = await getContent();

  return (
    <>
      <PageHero
        lang={locale}
        dict={dict}
        title={dict.works.title}
        lead={dict.works.lead}
        crumbs={[{ label: dict.nav.works, path: "/development-works" }]}
        image={{ src: "/images/photos/vehicles.jpg", alt: "", credit: "Free Press Journal" }}
      />
      <section className="py-14 sm:py-16">
        <Container>
          <Reveal className="mb-10 flex gap-3 rounded-2xl border border-saffron-200 bg-saffron-50 p-4 sm:p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-saffron-600" aria-hidden />
            <p className="text-[13.5px] leading-relaxed text-saffron-900">{dict.works.attributionNote}</p>
          </Reveal>
          <Suspense>
            <WorksList lang={locale} dict={dict} works={works} />
          </Suspense>
        </Container>
      </section>
      <SectionCta lang={locale} title={dict.works.ctaTitle} text={dict.works.ctaText} buttonLabel={dict.works.ctaButton} href="/citizen-connect#suggestion" />
    </>
  );
}
