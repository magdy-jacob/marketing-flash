import { createClient } from "@/lib/supabase/server";
import { createClient as createPublicClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import { 
  HomeContent, 
  AboutContent, 
  ContactContent, 
  WorkContent, 
  WorkProject, 
  Locale,
  NavigationContent,
  FooterContent
} from "@/data/types";

// Utility to handle fetching translations safely
async function fetchPageContent<T>(slug: string, locale: Locale): Promise<T> {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from("pages")
    .select(`
      id,
      slug,
      page_translations (
        content
      )
    `)
    .eq("slug", slug)
    .eq("is_published", true)
    // Supabase JS inner join using filter
    .eq("page_translations.locale", locale)
    .single();

  // Supabase returns an array for one-to-many relationships even with single() on the parent
  const result = data as any;
  if (error || !result || !result.page_translations || !result.page_translations[0]) {
    console.error(`Failed to fetch page content for slug: ${slug}, locale: ${locale}`, error);
    notFound();
  }

  return result.page_translations[0].content as unknown as T;
}

export async function getPageSeo(slug: string, locale: Locale): Promise<{ seo_title: string; seo_description: string }> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pages")
    .select(`page_translations (seo_title, seo_description)`)
    .eq("slug", slug)
    .eq("is_published", true)
    .eq("page_translations.locale", locale)
    .single();

  const result = data as any;
  if (error || !result || !result.page_translations || !result.page_translations[0]) {
    return { seo_title: "", seo_description: "" };
  }
  
  return {
    seo_title: result.page_translations[0].seo_title || "",
    seo_description: result.page_translations[0].seo_description || "",
  };
}

export async function getPageSections(slug: string, locale: Locale): Promise<Record<string, any>> {
  const supabase = await createClient();
  const pageId = await getPageId(slug, supabase);
  
  if (!pageId) {
    console.error(`Failed to find page id for slug: ${slug}`);
    return {};
  }

  const { data, error } = await supabase
    .from("sections")
    .select(`
      section_key,
      section_translations (content)
    `)
    .eq("page_id", pageId)
    .eq("is_visible", true)
    .order("sort_order")
    // Filter translations to the specific locale
    .eq("section_translations.locale", locale);

  if (error || !data) {
    console.error(`Failed to fetch sections for slug: ${slug}, locale: ${locale}`, error);
    return {};
  }

  const sections: Record<string, any> = {};
  for (const row of data as any[]) {
    if (row.section_translations && row.section_translations.length > 0) {
      sections[row.section_key] = row.section_translations[0].content;
    }
  }

  return sections;
}

async function getPageId(slug: string, supabase: any): Promise<string> {
  const { data } = await supabase.from("pages").select("id").eq("slug", slug).eq("is_published", true).single();
  return data?.id;
}

export async function getHomeContent(locale: Locale): Promise<HomeContent> {
  return fetchPageContent<HomeContent>("home", locale);
}

export async function getAboutContent(locale: Locale): Promise<AboutContent> {
  return fetchPageContent<AboutContent>("about", locale);
}

export async function getContactContent(locale: Locale): Promise<ContactContent> {
  return fetchPageContent<ContactContent>("contact", locale);
}

export async function getWorkContent(locale: Locale): Promise<WorkContent> {
  return fetchPageContent<WorkContent>("work", locale);
}

export async function getWorkProject(slug: string, locale: Locale): Promise<WorkProject | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("projects")
    .select(`
      id,
      slug,
      status,
      featured,
      cover_image_url,
      client_name,
      project_year,
      category,
      project_translations (
        title,
        description,
        short_description,
        content
      )
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .eq("project_translations.locale", locale)
    .single();

  const result = data as any;
  if (error || !result || !result.project_translations || !result.project_translations[0]) {
    return null;
  }

  const translation = result.project_translations[0];
  const contentObj = translation.content || {};

  return {
    ...contentObj,
    id: result.slug,
    slug: result.slug,
    title: translation.title || contentObj.title || result.slug,
    description: translation.description || translation.short_description || contentObj.description,
    image: result.cover_image_url || contentObj.image,
    category: result.category || contentObj.category,
    client: result.client_name || contentObj.client,
  } as unknown as WorkProject;
}

/**
 * Build-time / sitemap: fetch published project slugs with a bare public client
 * (no cookies, no SSR) — safe inside generateStaticParams and sitemap.ts.
 */
export async function getAllProjectsStatic(): Promise<{slug: string}[]> {
  const supabase = createPublicClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data, error } = await supabase
    .from("projects")
    .select("slug")
    .eq("status", "published");
  if (error || !data) return [];
  return data;
}

/**
 * Runtime alias — uses the SSR-aware server client.
 * Safe to call from Server Components and Server Actions at request time.
 */
export async function getAllProjects(): Promise<{slug: string}[]> {
  return getAllProjectsStatic();
}

export async function getPublishedProjects(locale: Locale): Promise<any[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select(`
      id,
      slug,
      status,
      featured,
      cover_image_url,
      client_name,
      project_year,
      category,
      project_translations (
        title,
        description,
        short_description,
        content
      )
    `)
    .eq("status", "published")
    .eq("project_translations.locale", locale)
    .order("sort_order");

  if (error || !data) return [];
  
  return data.map((d: any) => {
    const translation = d.project_translations?.[0] || {};
    const contentObj = translation.content || {};
    
    return {
      ...contentObj,
      id: d.slug,
      slug: d.slug,
      title: translation.title || contentObj.title || d.slug,
      description: translation.description || translation.short_description || contentObj.description,
      image: d.cover_image_url || contentObj.image,
      category: d.category || contentObj.category,
      client: d.client_name || contentObj.client,
      featured: d.featured,
    };
  }).filter(Boolean);
}

export async function getActiveServices(locale: Locale): Promise<any[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select(`
      id,
      slug,
      icon,
      service_translations (
        name,
        description,
        content
      )
    `)
    .eq("is_active", true)
    .eq("service_translations.locale", locale)
    .order("sort_order");

  if (error || !data) return [];
  
  return data.map((d: any) => {
    const translation = d.service_translations?.[0] || {};
    const contentObj = translation.content || {};
    
    return {
      ...contentObj,
      id: d.slug,
      title: translation.name || contentObj.title,
      description: translation.description || contentObj.description,
      icon: d.icon || contentObj.icon,
    };
  }).filter(Boolean);
}

export async function getActiveTeamMembers(locale: Locale): Promise<any[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("team_members")
    .select(`
      id,
      name,
      image_url,
      team_member_translations (
        role
      )
    `)
    .eq("is_active", true)
    .eq("team_member_translations.locale", locale)
    .order("sort_order");

  if (error || !data) return [];
  return data.map((d: any) => ({
    id: d.id,
    name: d.name,
    image: d.image_url, // Maps to 'image' for frontend props
    role: d.team_member_translations?.[0]?.role
  }));
}

export async function getActiveFaqs(locale: Locale): Promise<any[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("faqs")
    .select(`
      id,
      faq_translations (
        question,
        answer
      )
    `)
    .eq("is_active", true)
    .eq("faq_translations.locale", locale)
    .order("sort_order");

  if (error || !data) return [];
  return data.map((d: any) => ({
    q: d.faq_translations?.[0]?.question,
    a: d.faq_translations?.[0]?.answer
  }));
}

export async function getSiteSettings<T>(key: string): Promise<T> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", key)
    .single();

  const result = data as any;
  if (error || !result) {
    throw new Error(`Settings for key ${key} not found`);
  }
  return result.value as unknown as T;
}

// Global Site Config helpers
export async function getSocials(): Promise<Record<string, string>> {
  return await getSiteSettings<Record<string, string>>("socials");
}

export async function getContactInfo(): Promise<Record<string, string>> {
  return await getSiteSettings<Record<string, string>>("contact");
}

export async function getNavigation(locale: Locale): Promise<NavigationContent> {
  try {
    return await getSiteSettings<NavigationContent>(`navigation_${locale}`);
  } catch (error) {
    if (locale !== "ar") {
      return await getSiteSettings<NavigationContent>("navigation_ar");
    }
    throw error;
  }
}

export async function getFooter(locale: Locale): Promise<FooterContent> {
  try {
    return await getSiteSettings<FooterContent>(`footer_${locale}`);
  } catch (error) {
    if (locale !== "ar") {
      return await getSiteSettings<FooterContent>("footer_ar");
    }
    throw error;
  }
}
