import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { readDb } from "@/lib/store";
import { works } from "@/lib/data/works";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.sharmilapimplolkar.in";

const ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/development-works", priority: 0.9, changeFrequency: "weekly" },
  { path: "/vision", priority: 0.8, changeFrequency: "monthly" },
  { path: "/gallery", priority: 0.8, changeFrequency: "weekly" },
  { path: "/news", priority: 0.8, changeFrequency: "daily" },
  { path: "/events", priority: 0.7, changeFrequency: "weekly" },
  { path: "/citizen-connect", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const db = await readDb();
  const lastmod = db.news.reduce((m, n) => (n.date > m ? n.date : m), "2026-02-03");
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of locales) {
    for (const r of ROUTES) {
      entries.push({
        url: `${SITE_URL}/${lang}${r.path}`,
        lastModified: r.path === "/news" || r.path === "" ? lastmod : new Date().toISOString(),
        changeFrequency: r.changeFrequency,
        priority: r.priority,
        alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}${r.path}`])) },
      });
    }
    // Anchor sections for each verified initiative
    for (const w of works) {
      entries.push({ url: `${SITE_URL}/${lang}/development-works#${w.slug}`, lastModified: w.date, changeFrequency: "monthly", priority: 0.6 });
    }
  }
  return entries;
}
