import { SupabaseClient } from "@supabase/supabase-js";
import { homeContent } from "../../src/data/home";
import { aboutContent } from "../../src/data/about";
import { contactContent } from "../../src/data/contact";
import { workContent } from "../../src/data/work";

// Define the exact keys in the order they should appear for each page.
// This preserves the "Source of Truth" ordering from the local data.
const pagesConfig = [
  {
    slug: "home",
    content: homeContent,
    orderedKeys: [
      "hero",
      "intro",
      "statement",
      "howWeThink",
      "services",
      "work",
      "team",
      "stats",
      "finalStatement",
      "cta"
    ]
  },
  {
    slug: "about",
    content: aboutContent,
    orderedKeys: [
      "hero",
      "story",
      "ourStory",
      "journey",
      "philosophy",
      "capabilities",
      "beliefsDark",
      "workTogether",
      "results",
      "memory",
      "cta"
    ]
  },
  {
    slug: "contact",
    content: contactContent,
    orderedKeys: [
      "hero",
      "beforeWeTalk",
      "inquiry",
      "process",
      "contactInfo",
      "faq",
      "closingMessage"
    ]
  },
  {
    slug: "work",
    content: workContent,
    orderedKeys: [
      "hero",
      "processAfterPublishing",
      "brandSystem",
      "selectedWork",
      "results",
      "statement"
    ]
  }
];

export async function seedPages(supabase: SupabaseClient) {
  console.log("📄 Upserting Pages and Sections...");

  for (const page of pagesConfig) {
    console.log(`\n  - Upserting page: ${page.slug}`);
    
    // 1. Upsert Page
    const { data: pageRecord, error: pageError } = await supabase
      .from("pages")
      .upsert({ slug: page.slug }, { onConflict: "slug" })
      .select("id, slug")
      .single();

    if (pageError || !pageRecord) {
      console.error(`    ❌ Error upserting page ${page.slug}:`, pageError);
      continue;
    }

    // 2. Iterate through strictly ordered sections
    for (let i = 0; i < page.orderedKeys.length; i++) {
      const sectionKey = page.orderedKeys[i];
      
      // Upsert Section
      const { data: section, error: secError } = await supabase
        .from("sections")
        .upsert(
          {
            page_slug: pageRecord.slug,
            key: sectionKey,
            sort_order: i // Enforce local ordering
          },
          { onConflict: "page_slug,key" }
        )
        .select("id")
        .single();
        
      if (secError || !section) {
        console.error(`    ❌ Error upserting section ${sectionKey}:`, secError);
        continue;
      }

      // Upsert Translations
      const locales = ["ar", "en"] as const;
      
      for (const locale of locales) {
        // We explicitly cast the content to any here to allow dynamic indexing.
        // It maps exactly to our TypeScript interfaces anyway.
        const localizedPageData = (page.content as any)[locale];
        
        if (!localizedPageData || !localizedPageData[sectionKey]) {
           console.warn(`    ⚠️ Warning: Missing content for ${page.slug} -> ${sectionKey} (${locale})`);
           continue;
        }

        const sectionData = localizedPageData[sectionKey];

        const { error: transError } = await supabase
          .from("section_translations")
          .upsert(
            {
              section_id: section.id,
              locale: locale,
              content: sectionData // Storing the entire nested object as JSONB
            },
            { onConflict: "section_id,locale" }
          );

        if (transError) {
          console.error(`    ❌ Error upserting translation ${sectionKey} (${locale}):`, transError);
        }
      }
    }
    console.log(`    ✅ Page ${page.slug} synced successfully with ${page.orderedKeys.length} sections.`);
  }
}
