import { createHmac, timingSafeEqual, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { promises as fs } from "node:fs";
import path from "node:path";

export type Role = "admin" | "editor";

export interface SessionUser {
  username: string;
  role: Role;
}

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 8; // 8 hours

/**
 * Demo credentials come from environment variables so they can be rotated without
 * a code change. The defaults below are for local evaluation only.
 */
const USERS: Record<string, { password: string; role: Role }> = {
  [process.env.ADMIN_USERNAME || "admin"]: { password: process.env.ADMIN_PASSWORD || "admin123", role: "admin" },
  [process.env.EDITOR_USERNAME || "editor"]: { password: process.env.EDITOR_PASSWORD || "editor123", role: "editor" },
};

export const isDemoAuth = !process.env.ADMIN_PASSWORD && !process.env.EDITOR_PASSWORD;

const SECRET_FILE = path.join(process.env.DATA_DIR || path.join(process.cwd(), "data", "store"), ".session-secret");

async function getSecret(): Promise<Buffer> {
  if (process.env.SESSION_SECRET) return Buffer.from(process.env.SESSION_SECRET);
  try {
    return Buffer.from(await fs.readFile(SECRET_FILE, "utf8"), "hex");
  } catch {
    const secret = randomBytes(32);
    await fs.mkdir(path.dirname(SECRET_FILE), { recursive: true });
    await fs.writeFile(SECRET_FILE, secret.toString("hex"), { mode: 0o600 });
    return secret;
  }
}

function safeCompare(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

export async function verifyCredentials(username: string, password: string): Promise<SessionUser | null> {
  const user = USERS[username];
  if (!user || !safeCompare(password, user.password)) return null;
  return { username, role: user.role };
}

async function sign(payload: string): Promise<string> {
  const secret = await getSecret();
  const mac = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${Buffer.from(payload).toString("base64url")}.${mac}`;
}

async function verify(token: string | undefined): Promise<SessionUser | null> {
  if (!token) return null;
  const [p64, mac] = token.split(".");
  if (!p64 || !mac) return null;
  const secret = await getSecret();
  const expected = createHmac("sha256", secret).update(Buffer.from(p64, "base64url").toString()).digest("base64url");
  if (!safeCompare(mac, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(p64, "base64url").toString()) as SessionUser & { exp: number };
    if (payload.exp < Date.now()) return null;
    return { username: payload.username, role: payload.role };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  return verify(store.get(COOKIE)?.value);
}

export async function createSession(user: SessionUser): Promise<void> {
  const store = await cookies();
  const payload = JSON.stringify({ ...user, exp: Date.now() + MAX_AGE * 1000 });
  store.set(COOKIE, await sign(payload), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE);
}

/** Returns the session or null. Used by API routes to enforce roles. */
export async function requireRole(...roles: Role[]): Promise<SessionUser | null> {
  const user = await getSession();
  if (!user || !roles.includes(user.role)) return null;
  return user;
}
