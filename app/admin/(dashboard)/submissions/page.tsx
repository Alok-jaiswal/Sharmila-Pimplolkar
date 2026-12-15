import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import SubmissionsTable from "@/components/admin/SubmissionsTable";

export const dynamic = "force-dynamic";

export default async function AdminSubmissionsPage() {
  const user = await getSession();
  if (!user) redirect("/admin/login");
  return <SubmissionsTable />;
}
