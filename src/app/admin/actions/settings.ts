"use server";

import { createClient } from "@/lib/supabase/server";
import { withAdminAction } from "@/lib/auth-utils";
import { revalidatePath } from "next/cache";

export async function getAdminSiteSettings(key: string) {
  return withAdminAction(async () => {
    const supabase = (await createClient()) as any;
    
    const { data, error } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", key)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 is not found
      throw new Error(`Failed to fetch site settings: ${error.message}`);
    }

    return data?.value || null;
  });
}

export async function updateSiteSettings(key: string, value: any) {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;

    const { error } = await supabase
      .from("site_settings")
      .upsert(
        { key, value, updated_at: new Date().toISOString() },
        { onConflict: "key" }
      );

    if (error) {
      throw new Error(`Failed to update site settings: ${error.message}`);
    }

    // Log the activity
    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "updated_settings",
      entity_type: "site_settings",
      entity_id: null,
      metadata: { key }
    });

    // Revalidate paths since settings affect global layout
    revalidatePath("/ar", "layout");
    revalidatePath("/en", "layout");

    return true;
  });
}
