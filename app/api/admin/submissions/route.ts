import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { readDb } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Submissions contain personal data — administrators only. */
export async function GET() {
  const user = await requireRole("admin");
  if (!user) {
    const session = await requireRole("editor");
    return NextResponse.json({ ok: false, error: session ? "forbidden" : "unauthorized" }, { status: session ? 403 : 401 });
  }
  const db = await readDb();
  return NextResponse.json({ ok: true, items: db.submissions });
}
