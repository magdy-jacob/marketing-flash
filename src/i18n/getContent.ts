import { createClient } from "@/lib/supabase/server";
import { Locale } from "@/data/types";
import { notFound } from "next/navigation";

// Optional: Fallback to local data if DB fetch fails (good for dev if DB is unseeded)
import { homeContent } from "@/data/home";
import { aboutContent } from "@/data/about";
import { contactContent } from "@/data/contact";
import { workContent } from "@/data/work";
import { navigationContent } from "@/data/navigation";
import { footerContent } from "@/data/footer";
import { siteConfig } from "@/data/siteConfig";

const localFallbacks = {
  home: homeContent,
  about: aboutContent,
  contact: contactContent,
  work: workContent,
};

export async function getPageFromDB(slug: "home" | "about" | "contact" | "work", lang: Locale) {
  try {
    const supabase = await createClient();
    
    const { data: sections, error } = await supabase
      .from("sections")
      .select(`
        key,
        sort_order,
        section_translations (
          content
        )
      `)
      .eq("page_slug", slug)
      .eq("section_translations.locale", lang)
      .order("sort_order", { ascending: true });
      
    if (error || !sections || sections.length === 0) {
      if (error) console.error(`[Supabase] Error fetching page ${slug}:`, error);
      console.warn(`[Supabase] Falling back to local data for page: ${slug}`);
      return localFallbacks[slug][lang];
    }
    
    const pageData: any = {};
    for (const sec of sections as any[]) {
      // Because we filtered section_translations by locale, it will either be an array of length 1 or 0
      if (sec.section_translations && sec.section_translations.length > 0) {
        pageData[sec.key] = sec.section_translations[0].content;
      }
    }
    
    return pageData;
  } catch (error) {
    console.error(`Error fetching page ${slug}:`, error);
    return localFallbacks[slug][lang];
  }
}

export async function getGlobalSettings(lang: Locale) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from("site_settings").select("*");
    
    if (error || !data || data.length === 0) {
      if (error) console.error(`[Supabase] Error fetching settings:`, error);
      console.warn(`[Supabase] Falling back to local global settings`);
      return {
        navigation: navigationContent[lang],
        footer: footerContent[lang],
        contact: siteConfig.contact,
        socials: siteConfig.socials
      };
    }
    
    const settings: any = {};
    (data as any[]).forEach(row => { settings[row.key] = row.value; });
    
    return {
      navigation: settings[`navigation_${lang}`],
      footer: settings[`footer_${lang}`],
      contact: settings.contact,
      socials: settings.socials
    };
  } catch (error) {
    console.error(`Error fetching settings:`, error);
    return {
      navigation: navigationContent[lang],
      footer: footerContent[lang],
      contact: siteConfig.contact,
      socials: siteConfig.socials
    };
  }
}
