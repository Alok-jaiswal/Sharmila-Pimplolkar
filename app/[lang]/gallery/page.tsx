import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = getDictionary(lang as Locale);
  return buildMetadata({ lang: lang as Locale, path: "/gallery", title: dict.gallery.title, description: dict.gallery.lead, image: "/images/photos/samvidhan.jpg" });
}

export default async function GalleryPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const { gallery } = await getContent();

  return (
    <>
      <PageHero lang={locale} dict={dict} title={dict.gallery.title} lead={dict.gallery.lead} crumbs={[{ label: dict.nav.gallery, path: "/gallery" }]} image={{ src: "/images/photos/samvidhan.jpg", alt: "", credit: "Free Press Journal" }} />
      <section className="py-14 sm:py-16">
        <Container>
          <GalleryGrid lang={locale} dict={dict} photos={gallery} />
        </Container>
      </section>
    </>
  );
}
