"use server";

import { createClient, createAdminClient } from "@/lib/supabase/server";
import { withAdminAction } from "@/lib/auth-utils";
import { revalidatePath } from "next/cache";

export interface AdminPage {
  id: string;
  slug: string;
  sections: AdminSection[];
}

export interface AdminSection {
  id: string;
  key: string;
  sort_order: number;
  section_translations: any[];
}

export async function getAdminPagesWithSections() {
  return withAdminAction(async () => {
    const supabase = (await createClient()) as any;
    
    // We fetch all pages, and for each page, all sections
    const { data: pages, error } = await supabase
      .from("pages")
      .select(`
        id, 
        slug,
        sections(
          id, 
          key,
          sort_order,
          section_translations(locale, content)
        )
      `)
      .order("slug");

    if (error) {
      throw new Error(`Failed to fetch pages: ${error.message}`);
    }

    // Sort sections by sort_order
    pages.forEach((p: any) => {
      p.sections.sort((a: any, b: any) => a.sort_order - b.sort_order);
    });

    return pages as AdminPage[];
  });
}

export async function updateSectionVisibility(sectionId: string, is_visible: boolean) {
  // Deprecated since we removed is_visible from the database.
  // We can just return true to not break the UI if it's still called.
  return { success: true };
}

export async function updateSectionOrder(updates: { id: string; sort_order: number }[]) {
  return withAdminAction(async () => {
    const supabase = createAdminClient() as any;
    
    for (const update of updates) {
      const { error } = await supabase
        .from("sections" as any)
        .update({ sort_order: update.sort_order, updated_at: new Date().toISOString() })
        .eq("id", update.id);
        
      if (error) throw new Error(`Failed to update sort order: ${error.message}`);
    }

    // We can just revalidate all since this is rare
    revalidatePath("/ar", "layout");
    revalidatePath("/en", "layout");
    
    return true;
  });
}

export async function updateSectionTranslation(sectionId: string, locale: "ar" | "en", content: any) {
  return withAdminAction(async () => {
    const supabase = createAdminClient() as any;

    // Check if translation exists
    const { data: existing } = await supabase
      .from("section_translations" as any)
      .select("id")
      .eq("section_id", sectionId)
      .eq("locale", locale)
      .maybeSingle();

    if (existing) {
      const { error } = await supabase
        .from("section_translations" as any)
        .update({ content, updated_at: new Date().toISOString() })
        .eq("id", existing.id);
      
      if (error) throw new Error(`Failed to update translation: ${error.message}`);
    } else {
      const { error } = await supabase
        .from("section_translations" as any)
        .insert({
          section_id: sectionId,
          locale,
          content,
          updated_at: new Date().toISOString()
        });
        
      if (error) throw new Error(`Failed to create translation: ${error.message}`);
    }

    const { data: section } = await supabase.from("sections" as any).select("page_slug").eq("id", sectionId).single();
    if (section?.page_slug) {
      const slug = section.page_slug;
      revalidatePath(`/${locale}/${slug === 'home' ? '' : slug}`);
    }

    return true;
  });
}

export async function bulkUpdateSectionTranslations(updates: { sectionId: string, locale: "ar" | "en", content: any }[]) {
  return withAdminAction(async () => {
    const supabase = createAdminClient() as any;

    const slugsToRevalidate = new Set<{slug: string, locale: string}>();

    for (const update of updates) {
      const { sectionId, locale, content } = update;

      // Check if translation exists
      const { data: existing } = await supabase
        .from("section_translations" as any)
        .select("id")
        .eq("section_id", sectionId)
        .eq("locale", locale)
        .maybeSingle();

      if (existing) {
        const { error } = await supabase
          .from("section_translations" as any)
          .update({ content, updated_at: new Date().toISOString() })
          .eq("id", existing.id);
        
        if (error) throw new Error(`Failed to update translation: ${error.message}`);
      } else {
        const { error } = await supabase
          .from("section_translations" as any)
          .insert({
            section_id: sectionId,
            locale,
            content,
            updated_at: new Date().toISOString()
          });
          
        if (error) throw new Error(`Failed to create translation: ${error.message}`);
      }

      // Collect slugs to revalidate
      const { data: section } = await supabase.from("sections" as any).select("page_slug").eq("id", sectionId).single();
      if (section?.page_slug) {
        slugsToRevalidate.add({ slug: section.page_slug, locale });
      }
    }

    // Revalidate paths
    slugsToRevalidate.forEach(({ slug, locale }) => {
      revalidatePath(`/${locale}/${slug === 'home' ? '' : slug}`);
    });

    return true;
  });
}
