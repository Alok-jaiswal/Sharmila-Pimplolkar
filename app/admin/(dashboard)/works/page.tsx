import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { WorksManager } from "@/components/admin/Managers";

export const dynamic = "force-dynamic";

export default async function AdminWorksPage() {
  const user = await getSession();
  if (!user) redirect("/admin/login");
  return <WorksManager user={user} />;
}
