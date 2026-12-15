import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import LegalPage from "@/components/legal/LegalPage";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = getDictionary(lang as Locale);
  return buildMetadata({ lang: lang as Locale, path: "/disclaimer", title: dict.disclaimer.title, description: dict.disclaimer.intro });
}

export default function DisclaimerPage({ params }: { params: Promise<{ lang: string }> }) {
  return LegalPage({ params, kind: "disclaimer" });
}
