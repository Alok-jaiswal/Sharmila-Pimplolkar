import { NextRequest, NextResponse } from "next/server";
import { verifyCredentials, createSession, isDemoAuth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as { username?: string; password?: string } | null;
  if (!body?.username || !body?.password) {
    return NextResponse.json({ ok: false, error: "missing" }, { status: 400 });
  }
  const user = await verifyCredentials(body.username, body.password);
  if (!user) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 401 });
  }
  await createSession(user);
  return NextResponse.json({ ok: true, user, demo: isDemoAuth });
}
