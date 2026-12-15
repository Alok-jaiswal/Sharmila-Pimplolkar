"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Newspaper, CalendarDays, Construction, Images, Inbox, LogOut, Menu, X, Lock } from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/news", label: "News", icon: Newspaper },
  { href: "/admin/events", label: "Events", icon: CalendarDays },
  { href: "/admin/works", label: "Development Works", icon: Construction },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/submissions", label: "Citizen Submissions", icon: Inbox, adminOnly: true },
];

export default function AdminNav({ user }: { user: SessionUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  };

  const items = NAV.filter((n) => !n.adminOnly || user.role === "admin");

  const nav = (
    <nav className="flex flex-1 flex-col gap-1 px-3 py-4" aria-label="Admin">
      {items.map((n) => {
        const active = n.href === "/admin" ? pathname === "/admin" : pathname.startsWith(n.href);
        return (
          <Link
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition", active ? "bg-saffron-500 text-white shadow-md" : "text-white/70 hover:bg-white/10 hover:text-white")}
          >
            <n.icon className="h-4 w-4" aria-hidden />
            {n.label}
            {n.adminOnly && <Lock className="ml-auto h-3 w-3 opacity-70" aria-hidden />}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-navy-950 px-4 py-2.5 lg:hidden">
        <span className="text-sm font-semibold text-white">Menu</span>
        <button type="button" onClick={() => setOpen(true)} className="rounded-lg p-2 text-white" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-950/70" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-navy-950">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="font-display text-[16px] font-semibold text-white">Admin Panel</span>
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-2 text-white" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            {nav}
            <LogoutButton onLogout={logout} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy-950 text-white lg:flex">
        <div className="flex items-center gap-3 px-5 py-5">
          <span className="font-display text-[17px] font-semibold">Admin Panel</span>
        </div>
        <div className="mx-5 mb-3 h-px bg-gradient-to-r from-saffron-500 via-gold-400 to-transparent" aria-hidden />
        {nav}
        <LogoutButton onLogout={logout} />
      </aside>
    </>
  );
}

function LogoutButton({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="border-t border-white/10 p-3">
      <button type="button" onClick={onLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-white/70 hover:bg-white/10 hover:text-white">
        <LogOut className="h-4 w-4" aria-hidden /> Sign out
      </button>
    </div>
  );
}
