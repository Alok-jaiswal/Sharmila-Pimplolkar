import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata, siteConfig } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import FocusAreas from "@/components/home/FocusAreas";
import LatestActivities from "@/components/home/LatestActivities";
import VisionPreview from "@/components/home/VisionPreview";
import SectionCta from "@/components/ui/SectionCta";
import QuoteBand from "@/components/home/QuoteBand";
import Inspirations from "@/components/inspiration/Inspirations";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = getDictionary(lang as Locale);
  return buildMetadata({ lang: lang as Locale, path: "/", description: dict.meta.defaultDescription, image: siteConfig.ogImage });
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <Hero lang={locale} dict={dict} />
      <Intro lang={locale} dict={dict} />
      <Inspirations lang={locale} dict={dict} variant="cream" />
      <FocusAreas lang={locale} dict={dict} />
      <LatestActivities lang={locale} dict={dict} />
      <QuoteBand lang={locale} dict={dict} />
      <div className="mt-20 sm:mt-24">
        <VisionPreview lang={locale} dict={dict} />
      </div>
      <div className="mt-20 sm:mt-24">
        <SectionCta lang={locale} title={dict.home.ctaTitle} text={dict.home.ctaText} buttonLabel={dict.home.ctaButton} href="/citizen-connect" />
      </div>
    </>
  );
}
