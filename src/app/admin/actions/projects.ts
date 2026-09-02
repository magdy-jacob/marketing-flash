"use server";

import { createClient } from "@/lib/supabase/server";
import { withAdminAction } from "@/lib/auth-utils";
import { revalidatePath } from "next/cache";

export type ProjectTranslationInput = {
  title: string;
  short_description?: string;
  description?: string;
  challenge?: string;
  solution?: string;
  results?: string;
  testimonial?: string;
  testimonial_author?: string;
  content?: any;
};

export type ProjectInput = {
  slug: string;
  client_name?: string;
  category?: string;
  project_year?: number;
  status: "draft" | "published" | "archived";
  featured: boolean;
  sort_order: number;
  cover_image_url?: string;
  ar: ProjectTranslationInput;
  en: ProjectTranslationInput;
};

export async function getAdminProjects() {
  return withAdminAction(async () => {
    const supabase = (await createClient()) as any;
    const { data, error } = await supabase
      .from("projects")
      .select(`
        *,
        project_translations (
          locale, title, short_description, description, challenge, solution, results, testimonial, testimonial_author, content
        )
      `)
      .order("sort_order", { ascending: true });
    
    if (error) throw new Error(`Failed to fetch projects: ${error.message}`);
    return data;
  });
}

export async function createProject(data: ProjectInput) {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;

    // 1. Check slug uniqueness
    const { data: existing } = await supabase.from("projects").select("id").eq("slug", data.slug).single();
    if (existing) throw new Error("A project with this slug already exists.");

    // 2. Insert project
    const { data: project, error: projectError } = await supabase
      .from("projects")
      .insert({
        slug: data.slug,
        client_name: data.client_name,
        category: data.category,
        project_year: data.project_year,
        status: data.status,
        featured: data.featured,
        sort_order: data.sort_order,
        cover_image_url: data.cover_image_url,
        published_at: data.status === "published" ? new Date().toISOString() : null
      })
      .select()
      .single();

    if (projectError || !project) throw new Error(`Failed to create project: ${projectError?.message}`);

    // 3. Insert translations
    const { error: trError } = await supabase.from("project_translations").insert([
      { project_id: project.id, locale: "ar", ...data.ar },
      { project_id: project.id, locale: "en", ...data.en }
    ]);

    if (trError) {
      await supabase.from("projects").delete().eq("id", project.id);
      throw new Error(`Failed to save project translations: ${trError.message}`);
    }

    // 4. Log
    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "project_created",
      entity_type: "projects",
      entity_id: project.id,
      metadata: { slug: data.slug }
    });

    revalidateProjectPaths(data.slug);
    return project;
  });
}

export async function updateProject(id: string, data: ProjectInput) {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;

    // 1. Check slug uniqueness (if changing)
    const { data: currentProject } = await supabase.from("projects").select("slug").eq("id", id).single();
    if (currentProject?.slug !== data.slug) {
      const { data: existing } = await supabase.from("projects").select("id").eq("slug", data.slug).single();
      if (existing) throw new Error("A project with this slug already exists.");
    }

    // 2. Update project
    const { error: projectError } = await supabase
      .from("projects")
      .update({
        slug: data.slug,
        client_name: data.client_name,
        category: data.category,
        project_year: data.project_year,
        status: data.status,
        featured: data.featured,
        sort_order: data.sort_order,
        cover_image_url: data.cover_image_url,
        published_at: data.status === "published" && currentProject?.status !== "published" ? new Date().toISOString() : undefined
      })
      .eq("id", id);

    if (projectError) throw new Error(`Failed to update project: ${projectError.message}`);

    // 3. Update translations
    await supabase.from("project_translations").delete().eq("project_id", id);
    
    const { error: trError } = await supabase.from("project_translations").insert([
      { project_id: id, locale: "ar", ...data.ar },
      { project_id: id, locale: "en", ...data.en }
    ]);

    if (trError) throw new Error(`Failed to update project translations: ${trError.message}`);

    // 4. Log
    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "project_updated",
      entity_type: "projects",
      entity_id: id,
      metadata: { slug: data.slug }
    });

    revalidateProjectPaths(currentProject?.slug || data.slug);
    if (currentProject?.slug !== data.slug) {
      revalidateProjectPaths(data.slug);
    }
    
    return true;
  });
}

export async function updateProjectStatus(id: string, status: "draft" | "published" | "archived") {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;
    
    const { data: project } = await supabase.from("projects").select("slug, status").eq("id", id).single();
    if (!project) throw new Error("Project not found");

    const updates: any = { status };
    if (status === "published" && project.status !== "published") {
      updates.published_at = new Date().toISOString();
    }

    const { error } = await supabase.from("projects").update(updates).eq("id", id);
    if (error) throw new Error(`Failed to update status: ${error.message}`);

    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: `project_${status}`,
      entity_type: "projects",
      entity_id: id,
      metadata: { slug: project.slug }
    });

    revalidateProjectPaths(project.slug);
    return true;
  });
}

export async function deleteProject(id: string) {
  return withAdminAction(async (user) => {
    const supabase = (await createClient()) as any;
    
    const { data: project } = await supabase.from("projects").select("slug").eq("id", id).single();
    
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) throw new Error(`Failed to delete project: ${error.message}`);

    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      action: "project_deleted",
      entity_type: "projects",
      entity_id: id,
      metadata: { slug: project?.slug }
    });

    revalidateProjectPaths(project?.slug);
    return true;
  });
}

function revalidateProjectPaths(slug?: string) {
  revalidatePath("/admin/projects");
  revalidatePath("/ar/work");
  revalidatePath("/en/work");
  revalidatePath("/ar");
  revalidatePath("/en");
  
  if (slug) {
    revalidatePath(`/ar/work/${slug}`);
    revalidatePath(`/en/work/${slug}`);
  }
}
