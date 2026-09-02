import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminLayoutWrapper } from "@/components/admin/layout/AdminLayoutWrapper";
import { AdminAuthProvider, type AdminProfile } from "@/components/admin/layout/AdminAuthProvider";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // Authorize user against admin_profiles
  const { data, error } = await supabase
    .from("admin_profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const profile = data as any;

  if (error || !profile || !profile.is_active || profile.role !== "admin") {
    redirect("/admin/login?error=unauthorized");
  }

  return (
    <AdminAuthProvider profile={profile}>
      <AdminLayoutWrapper>{children}</AdminLayoutWrapper>
    </AdminAuthProvider>
  );
}
