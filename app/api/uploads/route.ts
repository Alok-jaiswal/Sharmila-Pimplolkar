import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { requireRole } from "@/lib/auth";
import { UPLOAD_DIR } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Administrators/edititors upload photographs for content items. Returns a public URL. */
export async function POST(req: NextRequest) {
  const user = await requireRole("admin", "editor");
  if (!user) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ ok: false, error: "no-file" }, { status: 400 });
  if (!TYPES.includes(file.type) || file.size > 8 * 1024 * 1024) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const ext = path.extname(file.name).toLowerCase() || ".jpg";
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
  await fs.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ ok: true, url: `/api/uploads/${name}` });
}
