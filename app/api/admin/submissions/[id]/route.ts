import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole("admin");
  if (!user) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as { status?: string };
  if (body.status !== "new" && body.status !== "reviewed") return NextResponse.json({ ok: false, error: "bad-status" }, { status: 400 });

  const db = await readDb();
  const s = db.submissions.find((x) => x.id === id);
  if (!s) return NextResponse.json({ ok: false, error: "not-found" }, { status: 404 });
  s.status = body.status;
  await writeDb(db);
  return NextResponse.json({ ok: true, item: s });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole("admin");
  if (!user) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  const db = await readDb();
  const idx = db.submissions.findIndex((x) => x.id === id);
  if (idx === -1) return NextResponse.json({ ok: false, error: "not-found" }, { status: 404 });
  db.submissions.splice(idx, 1);
  await writeDb(db);
  return NextResponse.json({ ok: true });
}
