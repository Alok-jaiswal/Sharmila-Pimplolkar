import { NextResponse } from "next/server";
import { getSession, isDemoAuth } from "@/lib/auth";

export async function GET() {
  const user = await getSession();
  return NextResponse.json({ user, demo: isDemoAuth });
}
