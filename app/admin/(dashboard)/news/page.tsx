import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { NewsManager } from "@/components/admin/Managers";

export const dynamic = "force-dynamic";

export default async function AdminNewsPage() {
  const user = await getSession();
  if (!user) redirect("/admin/login");
  return <NewsManager user={user} />;
}
