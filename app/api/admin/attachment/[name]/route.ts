import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { requireRole } from "@/lib/auth";
import { UPLOAD_DIR } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SAFE = /^[0-9]+-[A-Za-z0-9._-]+$/;
const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

/** Serves an uploaded attachment to authenticated administrators only. */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ name: string }> }) {
  const user = await requireRole("admin");
  if (!user) return new NextResponse("Unauthorized", { status: 401 });
  const { name } = await params;
  if (!SAFE.test(name) || name.includes("..")) return new NextResponse("Not found", { status: 404 });
  try {
    const data = await fs.readFile(path.join(UPLOAD_DIR, name));
    const ext = path.extname(name).toLowerCase();
    return new NextResponse(new Uint8Array(data), {
      headers: {
        "content-type": TYPES[ext] ?? "application/octet-stream",
        "content-disposition": "inline",
        "cache-control": "private, no-store",
        "x-content-type-options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
