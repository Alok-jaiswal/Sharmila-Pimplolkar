import type { Metadata } from "next";
import { locales, defaultLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.sharmilapimplolkar.in";

export const siteConfig = {
  url: SITE_URL,
  name: "Sharmila Pimplolkar — Mayor, Thane",
  ogImage: process.env.NEXT_PUBLIC_STATIC_EXPORT === "true" ? "/og.png" : "/og",
};

type SeoInput = {
  lang: (typeof locales)[number];
  path: string; // locale-stripped, e.g. "/about"
  title?: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
};

export function buildMetadata({ lang, path, title, description, image, type = "website" }: SeoInput): Metadata {
  const dict = getDictionary(lang);
  const fullTitle = title ? `${title} | ${dict.meta.siteName.split(" | ")[0]}` : dict.meta.defaultTitle;
  const desc = description ?? dict.meta.defaultDescription;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${SITE_URL}/${l}${path === "/" ? "" : path}`;
  if (path === "/") languages["x-default"] = `${SITE_URL}/${defaultLocale}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: fullTitle,
    description: desc,
    alternates: {
      canonical: `${SITE_URL}/${lang}${path === "/" ? "" : path}`,
      languages,
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: `${SITE_URL}/${lang}${path === "/" ? "" : path}`,
      siteName: dict.meta.siteName,
      locale: lang === "mr" ? "mr_IN" : "en_IN",
      alternateLocale: lang === "mr" ? ["en_IN"] : ["mr_IN"],
      images: image ? [{ url: image, width: 1200, height: 630, alt: fullTitle }] : [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: fullTitle }],
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: image ? [image] : [siteConfig.ogImage],
    },
  };
}

export function personJsonLd(lang: (typeof locales)[number]) {
  const dict = getDictionary(lang);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: lang === "mr" ? "शर्मिला रोहित पिंपळोलकर (गायकवाड)" : "Sharmila Rohit Pimplolkar (Gaikwad)",
    alternateName: "Sharmila Pimplolkar",
    jobTitle: lang === "mr" ? "महापौर, ठाणे महानगरपालिका" : "Mayor, Thane Municipal Corporation",
    worksFor: {
      "@type": "GovernmentOrganization",
      name: "Thane Municipal Corporation",
      url: "https://thanecity.gov.in/",
      address: { "@type": "PostalAddress", addressLocality: "Thane", addressRegion: "Maharashtra", postalCode: "400602", addressCountry: "IN" },
    },
    address: { "@type": "PostalAddress", addressLocality: "Thane", addressRegion: "Maharashtra", addressCountry: "IN" },
    url: `${SITE_URL}/${lang}`,
    description: dict.meta.defaultDescription,
    knowsLanguage: ["mr", "en"],
    image: `${SITE_URL}/images/photos/pudhari-oath.jpg`,
  };
}

export function breadcrumbJsonLd(lang: (typeof locales)[number], items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}/${lang}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
