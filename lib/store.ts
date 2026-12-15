import { promises as fs } from "node:fs";
import path from "node:path";
import type { NewsItem, EventItem, Work, GalleryPhoto } from "@/lib/data/types";
import { news as seedNews } from "@/lib/data/news";
import { events as seedEvents } from "@/lib/data/events";
import { works as seedWorks } from "@/lib/data/works";
import { gallery as seedGallery } from "@/lib/data/gallery";

/**
 * Lightweight JSON persistence layer.
 *
 * This is the single integration point for a CMS/database: swap `readDb`/`writeDb`
 * for your CMS or database client and every page and API route keeps working.
 * Content is seeded from the verified static data on first run.
 */

export type SubmissionType = "grievance" | "suggestion" | "appointment" | "feedback" | "contact";

export interface Submission {
  id: string;
  reference: string;
  type: SubmissionType;
  name: string;
  mobile?: string;
  email?: string;
  ward?: string;
  category?: string;
  subject?: string;
  message: string;
  preferredDate?: string;
  preferredTime?: string;
  rating?: number;
  attachment?: { filename: string; storedName: string; size: number; mime: string };
  status: "new" | "reviewed";
  createdAt: string;
  lang: "mr" | "en";
}

export interface Settings {
  siteNoticeMr: string;
  siteNoticeEn: string;
  grievanceApiUrl: string; // authorised grievance management API endpoint (empty = not integrated)
  grievanceApiKeySet: boolean;
}

export interface Db {
  news: NewsItem[];
  events: EventItem[];
  works: Work[];
  gallery: GalleryPhoto[];
  submissions: Submission[];
  settings: Settings;
}

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data", "store");
const DB_FILE = path.join(DATA_DIR, "db.json");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

const defaultSettings: Settings = {
  siteNoticeMr: "",
  siteNoticeEn: "",
  grievanceApiUrl: process.env.GRIEVANCE_API_URL || "",
  grievanceApiKeySet: Boolean(process.env.GRIEVANCE_API_KEY),
};

function seed(): Db {
  return {
    news: structuredClone(seedNews),
    events: structuredClone(seedEvents),
    works: structuredClone(seedWorks),
    gallery: structuredClone(seedGallery),
    submissions: [],
    settings: defaultSettings,
  };
}

let writeQueue: Promise<void> = Promise.resolve();

export async function readDb(): Promise<Db> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<Db>;
    const base = seed();
    // Keep any new seeded items that were added after the db file was created
    return {
      ...base,
      ...parsed,
      news: mergeById(base.news, parsed.news ?? []),
      events: mergeById(base.events, parsed.events ?? []),
      works: mergeById(base.works, parsed.works ?? []),
      gallery: mergeById(base.gallery, parsed.gallery ?? []),
      submissions: parsed.submissions ?? [],
      settings: { ...base.settings, ...(parsed.settings ?? {}) },
    };
  } catch (err: unknown) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") console.error("readDb", err);
    const db = seed();
    await writeDb(db);
    return db;
  }
}

function mergeById<T extends { id: string }>(seeded: T[], stored: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of seeded) map.set(item.id, item);
  for (const item of stored) map.set(item.id, item);
  return Array.from(map.values());
}

export async function writeDb(db: Db): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmp = `${DB_FILE}.${process.pid}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmp, DB_FILE);
  });
  return writeQueue;
}

export async function mutateDb<T>(fn: (db: Db) => T | Promise<T>): Promise<T> {
  const db = await readDb();
  const result = await fn(db);
  await writeDb(db);
  return result;
}

/** Public content helpers used by pages */
export async function getContent() {
  const db = await readDb();
  return { news: db.news, events: db.events, works: db.works, gallery: db.gallery, settings: db.settings };
}

export function makeReference(prefix = "CC"): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${ymd}-${rand}`;
}
