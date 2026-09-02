"use server";

import { createClient } from "@/lib/supabase/server";
import { withAdminAction } from "@/lib/auth-utils";
import { revalidatePath } from "next/cache";
import { Database } from "@/types/database";

type Lead = Database["public"]["Tables"]["leads"]["Row"];

export const getAdminLeads = async () => {
  return withAdminAction(async (user: any) => {
    const supabase = (await createClient()) as any;
    const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching leads:", error);
    throw new Error("Failed to fetch leads");
  }

    return { leads: data as Lead[] };
  });
};

export const updateLeadStatus = async (leadId: string, status: string) => {
  return withAdminAction(async (user: any) => {
    const supabase = (await createClient()) as any;
    const { error } = await supabase
      .from("leads")
      .update({ status })
      .eq("id", leadId);

    if (error) {
      console.error("Error updating lead status:", error);
      throw new Error("Failed to update lead status");
    }

    // Log activity
    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "UPDATE_LEAD_STATUS",
      entity_type: "leads",
      entity_id: leadId,
      metadata: { new_status: status }
    });

    revalidatePath("/admin/leads");
    return { success: true };
  });
};

export const updateLeadNotes = async (leadId: string, internalNotes: string) => {
  return withAdminAction(async (user: any) => {
    const supabase = (await createClient()) as any;
    const { error } = await supabase
      .from("leads")
      .update({ internal_notes: internalNotes })
      .eq("id", leadId);

    if (error) {
      console.error("Error updating lead notes:", error);
      throw new Error("Failed to update lead notes");
    }

    // Log activity
    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "UPDATE_LEAD_NOTES",
      entity_type: "leads",
      entity_id: leadId,
      metadata: { updated_notes: true }
    });

    revalidatePath("/admin/leads");
    return { success: true };
  });
};
