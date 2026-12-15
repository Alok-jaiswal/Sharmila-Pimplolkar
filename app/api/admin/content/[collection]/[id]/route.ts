import { NextRequest, NextResponse } from "next/server";
import { requireRole, getSession } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";
import type { NewsItem, EventItem, Work, GalleryPhoto } from "@/lib/data/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const collections = ["news", "events", "works", "gallery"] as const;
type Collection = (typeof collections)[number];
type Item = NewsItem | EventItem | Work | GalleryPhoto;

export async function PUT(req: NextRequest, { params }: { params: Promise<{ collection: string; id: string }> }) {
  const { collection, id } = await params;
  const user = await requireRole("admin", "editor");
  if (!user) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  if (!(collections as readonly string[]).includes(collection)) return NextResponse.json({ ok: false, error: "unknown" }, { status: 404 });

  const body = (await req.json().catch(() => null)) as { item?: Item } | null;
  if (!body?.item) return NextResponse.json({ ok: false, error: "bad-request" }, { status: 400 });

  const db = await readDb();
  const list = db[collection as Collection] as Item[];
  const idx = list.findIndex((i) => i.id === id);
  if (idx === -1) return NextResponse.json({ ok: false, error: "not-found" }, { status: 404 });
  list[idx] = { ...body.item, id };
  await writeDb(db);
  return NextResponse.json({ ok: true, item: list[idx] });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ collection: string; id: string }> }) {
  const { collection, id } = await params;
  const session = await getSession();
  if (!session) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  if (!(collections as readonly string[]).includes(collection)) return NextResponse.json({ ok: false, error: "unknown" }, { status: 404 });

  const db = await readDb();
  const list = db[collection as Collection] as Item[];
  const idx = list.findIndex((i) => i.id === id);
  if (idx === -1) return NextResponse.json({ ok: false, error: "not-found" }, { status: 404 });
  list.splice(idx, 1);
  await writeDb(db);
  return NextResponse.json({ ok: true });
}
