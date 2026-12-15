import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { EventsManager } from "@/components/admin/Managers";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage() {
  const user = await getSession();
  if (!user) redirect("/admin/login");
  return <EventsManager user={user} />;
}
