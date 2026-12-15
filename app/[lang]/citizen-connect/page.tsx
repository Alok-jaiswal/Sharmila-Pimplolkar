import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import CitizenConnect from "@/components/citizen/CitizenConnect";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = getDictionary(lang as Locale);
  return buildMetadata({ lang: lang as Locale, path: "/citizen-connect", title: dict.citizen.title, description: dict.citizen.lead });
}

export default async function CitizenPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero lang={locale} dict={dict} title={dict.citizen.title} lead={dict.citizen.lead} crumbs={[{ label: dict.nav.citizen, path: "/citizen-connect" }]} image={{ src: "/images/photos/water-review.jpg", alt: "", credit: "Free Press Journal" }} />
      <CitizenConnect lang={locale} dict={dict} />
    </>
  );
}
