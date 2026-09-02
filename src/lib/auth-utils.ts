import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = (await createClient()) as any;
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Unauthorized: No active session");
  }

  const { data: profile, error: profileError } = await supabase
    .from("admin_profiles")
    .select("role, is_active")
    .eq("id", user.id)
    .single();

  if (profileError || !profile) {
    throw new Error("Unauthorized: Admin profile not found");
  }

  if (!profile.is_active) {
    throw new Error("Unauthorized: Admin account is inactive");
  }

  if (profile.role !== "admin") {
    // For now we only have admin. If 'editor' role is added later, we might adjust this.
    throw new Error("Unauthorized: Insufficient privileges");
  }

  return user;
}

/**
 * Helper to safely handle Server Actions, catching errors
 * and standardizing the response.
 */
export async function withAdminAction<T>(action: (user: any) => Promise<T>): Promise<{ success: boolean; data?: T; error?: string }> {
  try {
    const user = await requireAdmin();
    const data = await action(user);
    return { success: true, data };
  } catch (error: any) {
    console.error("Admin Action Error:", error);
    // Sanitize: never expose internal auth sub-reasons (profile not found,
    // account inactive, etc.) to the caller. Generic "Unauthorized" is enough.
    const message: string = error.message || "An unexpected error occurred";
    const sanitized = message.startsWith("Unauthorized:")
      ? "Unauthorized"
      : message;
    return { success: false, error: sanitized };
  }
}
