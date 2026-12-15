import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { GalleryManager } from "@/components/admin/Managers";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const user = await getSession();
  if (!user) redirect("/admin/login");
  return <GalleryManager user={user} />;
}
