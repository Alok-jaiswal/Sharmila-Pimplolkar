import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import AdminNav from "@/components/admin/AdminNav";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  if (!user) redirect("/admin/login");

  return (
    <div className="flex min-h-screen">
      <AdminNav user={user} />
      <div className="flex min-w-0 flex-1 flex-col pt-12 lg:pt-0">
        <header className="flex items-center justify-between border-b border-ink-100 bg-white px-4 py-3 lg:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <Image src="/images/logo.png" alt="Shiv Sena" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
            <span className="font-display text-[16px] font-semibold text-navy-900">Admin Panel</span>
          </div>
          <div className="hidden items-center gap-2 text-[13px] text-ink-500 lg:block">
            Signed in as <span className="font-semibold text-navy-900">{user.username}</span>
            <span className="rounded-full bg-navy-900 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">{user.role}</span>
          </div>
          <Link href="/mr" className="rounded-full border border-ink-200 px-3.5 py-1.5 text-[12.5px] font-semibold text-navy-900 hover:border-saffron-400 hover:bg-saffron-50">
            View website →
          </Link>
        </header>
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
