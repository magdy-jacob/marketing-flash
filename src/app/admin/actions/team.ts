"use server";

import { createClient } from "@/lib/supabase/server";
import { withAdminAction } from "@/lib/auth-utils";
import { revalidatePath } from "next/cache";

export type TeamMemberInput = {
  name: string;
  image_url?: string;
  linkedin_url?: string;
  is_active: boolean;
  sort_order: number;
  ar: { role: string; bio: string };
  en: { role: string; bio: string };
};

export async function getAdminTeamMembers() {
  return withAdminAction(async () => {
    const supabase = (await createClient()) as any;
    const { data, error } = await supabase
      .from("team_members")
      .select(`*, team_member_translations(locale, role, bio)`)
      .order("sort_order", { ascending: true });
    
    if (error) throw new Error(`Failed to fetch team members: ${error.message}`);
    return data;
  });
}

export async function createTeamMember(data: TeamMemberInput) {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;

    // 1. Insert base team member
    const { data: member, error: memberError } = await supabase
      .from("team_members")
      .insert({
        name: data.name,
        image_url: data.image_url,
        linkedin_url: data.linkedin_url,
        is_active: data.is_active,
        sort_order: data.sort_order,
      })
      .select()
      .single();

    if (memberError || !member) throw new Error(`Failed to create team member: ${memberError?.message}`);

    // 2. Insert translations
    const { error: trError } = await supabase.from("team_member_translations").insert([
      { team_member_id: member.id, locale: "ar", role: data.ar.role, bio: data.ar.bio },
      { team_member_id: member.id, locale: "en", role: data.en.role, bio: data.en.bio }
    ]);

    if (trError) {
      // rollback if failed
      await supabase.from("team_members").delete().eq("id", member.id);
      throw new Error(`Failed to save translations: ${trError.message}`);
    }

    // 3. Log Activity
    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "team_member_created",
      entity_type: "team_members",
      entity_id: member.id,
      metadata: { name: data.name }
    });

    revalidatePaths();
    return member;
  });
}

export async function updateTeamMember(id: string, data: TeamMemberInput) {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;

    const { error: memberError } = await supabase
      .from("team_members")
      .update({
        name: data.name,
        image_url: data.image_url,
        linkedin_url: data.linkedin_url,
        is_active: data.is_active,
        sort_order: data.sort_order,
      })
      .eq("id", id);

    if (memberError) throw new Error(`Failed to update team member: ${memberError.message}`);

    // Upsert translations (Supabase upsert needs primary key, but unique constraint is on (team_member_id, locale))
    // We can just update them individually assuming they exist, or delete and re-insert.
    // Deleting and re-inserting is safer to ensure we don't hit "no row found" on update.
    await supabase.from("team_member_translations").delete().eq("team_member_id", id);
    
    const { error: trError } = await supabase.from("team_member_translations").insert([
      { team_member_id: id, locale: "ar", role: data.ar.role, bio: data.ar.bio },
      { team_member_id: id, locale: "en", role: data.en.role, bio: data.en.bio }
    ]);

    if (trError) throw new Error(`Failed to update translations: ${trError.message}`);

    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "team_member_updated",
      entity_type: "team_members",
      entity_id: id,
      metadata: { name: data.name }
    });

    revalidatePaths();
    return true;
  });
}

export async function deleteTeamMember(id: string) {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;
    
    // Get member to log name
    const { data: member } = await supabase.from("team_members").select("name").eq("id", id).single();

    const { error } = await supabase.from("team_members").delete().eq("id", id);
    if (error) throw new Error(`Delete failed: ${error.message}`);

    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "team_member_deleted",
      entity_type: "team_members",
      entity_id: id,
      metadata: { name: member?.name }
    });

    revalidatePaths();
    return true;
  });
}

export async function toggleTeamMemberVisibility(id: string, is_active: boolean) {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;
    const { error } = await supabase.from("team_members").update({ is_active }).eq("id", id);
    if (error) throw new Error(`Visibility toggle failed: ${error.message}`);

    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "team_member_updated",
      entity_type: "team_members",
      entity_id: id,
      metadata: { field: "is_active", value: is_active }
    });

    revalidatePaths();
    return true;
  });
}

export async function reorderTeamMembers(updates: { id: string; sort_order: number }[]) {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;
    
    // Perform bulk update in a loop (Supabase RPC is better, but this is fine for small lists)
    for (const update of updates) {
      const { error } = await supabase.from("team_members").update({ sort_order: update.sort_order }).eq("id", update.id);
      if (error) throw new Error(`Reorder failed for id ${update.id}: ${error.message}`);
    }

    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "team_member_updated",
      entity_type: "team_members",
      metadata: { action: "reorder", count: updates.length }
    });

    revalidatePaths();
    return true;
  });
}

function revalidatePaths() {
  revalidatePath("/admin/team");
  revalidatePath("/ar");
  revalidatePath("/en");
  revalidatePath("/ar/about");
  revalidatePath("/en/about");
}
