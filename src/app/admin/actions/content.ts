"use server";

import { createClient } from "@/lib/supabase/server";
import { withAdminAction } from "@/lib/auth-utils";
import { revalidatePath } from "next/cache";

export interface AdminPage {
  id: string;
  slug: string;
  page_type: string;
  is_published: boolean;
  page_translations: any[];
  sections: AdminSection[];
}

export interface AdminSection {
  id: string;
  section_key: string;
  section_type: string;
  sort_order: number;
  is_visible: boolean;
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
        page_type, 
        is_published,
        page_translations(locale, title),
        sections(
          id, 
          section_key, 
          section_type, 
          sort_order, 
          is_visible,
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
  return withAdminAction(async () => {
    const supabase = (await createClient()) as any;
    
    const { error } = await supabase
      .from("sections" as any)
      .update({ is_visible, updated_at: new Date().toISOString() })
      .eq("id", sectionId);

    if (error) throw new Error(`Failed to update visibility: ${error.message}`);
    
    // We should revalidate paths. Since we don't know the exact page here easily, 
    // we could fetch it, or just revalidate everything.
    const { data: section } = await supabase.from("sections" as any).select("page_id(slug)").eq("id", sectionId).single();
    if (section?.page_id?.slug) {
      const slug = section.page_id.slug;
      revalidatePath(`/en/${slug === 'home' ? '' : slug}`);
      revalidatePath(`/ar/${slug === 'home' ? '' : slug}`);
    }

    return true;
  });
}

export async function updateSectionOrder(updates: { id: string; sort_order: number }[]) {
  return withAdminAction(async () => {
    const supabase = (await createClient()) as any;
    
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
    const supabase = (await createClient()) as any;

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

    const { data: section } = await supabase.from("sections" as any).select("page_id(slug)").eq("id", sectionId).single();
    if (section?.page_id?.slug) {
      const slug = section.page_id.slug;
      revalidatePath(`/${locale}/${slug === 'home' ? '' : slug}`);
    }

    return true;
  });
}
