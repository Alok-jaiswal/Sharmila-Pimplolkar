import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import NewsGrid from "@/components/news/NewsGrid";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = getDictionary(lang as Locale);
  return buildMetadata({ lang: lang as Locale, path: "/news", title: dict.news.title, description: dict.news.lead, image: "/images/photos/pti-election.jpg" });
}

export default async function NewsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const { news } = await getContent();

  return (
    <>
      <PageHero lang={locale} dict={dict} title={dict.news.title} lead={dict.news.lead} crumbs={[{ label: dict.nav.news, path: "/news" }]} image={{ src: "/images/photos/pti-election.jpg", alt: "", credit: "PTI / The Tribune" }} />
      <section className="py-14 sm:py-16">
        <Container>
          <NewsGrid lang={locale} dict={dict} items={news} />
        </Container>
      </section>
    </>
  );
}
