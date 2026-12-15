import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";
import type { NewsItem, EventItem, Work, GalleryPhoto } from "@/lib/data/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const collections = ["news", "events", "works", "gallery"] as const;
type Collection = (typeof collections)[number];

type Item = NewsItem | EventItem | Work | GalleryPhoto;

function isCollection(v: string): v is Collection {
  return (collections as readonly string[]).includes(v);
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const user = await requireRole("admin", "editor");
  if (!user) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  if (!isCollection(collection)) return NextResponse.json({ ok: false, error: "unknown" }, { status: 404 });
  const db = await readDb();
  return NextResponse.json({ ok: true, items: db[collection] });
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const user = await requireRole("admin", "editor");
  if (!user) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  if (!isCollection(collection)) return NextResponse.json({ ok: false, error: "unknown" }, { status: 404 });

  const body = (await req.json().catch(() => null)) as { item?: Item } | null;
  if (!body?.item || typeof body.item !== "object") return NextResponse.json({ ok: false, error: "bad-request" }, { status: 400 });

  const db = await readDb();
  const item = body.item;
  if (!item.id) item.id = `${collection}-${Date.now()}`;
  if ((db[collection] as Item[]).some((i) => i.id === item.id)) {
    return NextResponse.json({ ok: false, error: "duplicate" }, { status: 409 });
  }
  (db[collection] as Item[]).unshift(item);
  await writeDb(db);
  return NextResponse.json({ ok: true, item }, { status: 201 });
}
