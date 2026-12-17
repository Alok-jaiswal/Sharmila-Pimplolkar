"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, Lock, AlertCircle, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [v, setV] = useState({ username: "", password: "" });
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [demo, setDemo] = useState(false);

  useEffect(() => {
    fetch("/api/admin/me")
      .then((r) => r.json())
      .then((j) => {
        if (j.user) router.replace("/admin");
        else setDemo(Boolean(j.demo));
      })
      .catch(() => undefined);
  }, [router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(v),
      });
      if (res.ok) router.replace("/admin");
      else setState("error");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4 py-12">
      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-saffron-500/15 blur-3xl" aria-hidden />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <div className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="Shiv Sena" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
          <div>
            <h1 className="font-display text-[20px] font-semibold text-navy-900">Admin Panel</h1>
            <p className="text-[12px] text-ink-400">Mayor's Office website — content & submissions</p>
          </div>
        </div>
        {demo && (
          <div className="mt-5 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] leading-relaxed text-amber-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              Demo credentials in use. Sign in with <strong>admin / admin123</strong> (full access) or <strong>editor / editor123</strong> (content only). Set <code>ADMIN_PASSWORD</code> and <code>EDITOR_PASSWORD</code> in production.
            </span>
          </div>
        )}
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">Username</span>
            <input
              autoComplete="username"
              value={v.username}
              onChange={(e) => setV({ ...v, username: e.target.value })}
              className="w-full rounded-xl border border-ink-200 px-3.5 py-2.5 text-[16px] focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200"
              required
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">Password</span>
            <input
              type="password"
              autoComplete="current-password"
              value={v.password}
              onChange={(e) => setV({ ...v, password: e.target.value })}
              className="w-full rounded-xl border border-ink-200 px-3.5 py-2.5 text-[16px] focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200"
              required
            />
          </label>
          {state === "error" && (
            <div role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-[13px] text-red-700 ring-1 ring-red-200">
              <AlertCircle className="h-4 w-4" aria-hidden /> Incorrect username or password
            </div>
          )}
          <Button type="submit" className="w-full" disabled={state === "loading"}>
            {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Lock className="h-4 w-4" aria-hidden />}
            Sign in
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
