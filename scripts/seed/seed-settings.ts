import { SupabaseClient } from "@supabase/supabase-js";
import { siteConfig } from "../../src/data/siteConfig";
import { navigationContent } from "../../src/data/navigation";
import { footerContent } from "../../src/data/footer";

export async function seedSettings(supabase: SupabaseClient) {
  console.log("⚙️ Upserting Global Settings...");

  const settings = [
    { key: "socials", value: siteConfig.socials },
    { key: "contact", value: siteConfig.contact },
    { key: "navigation_ar", value: navigationContent.ar },
    { key: "navigation_en", value: navigationContent.en },
    { key: "footer_ar", value: footerContent.ar },
    { key: "footer_en", value: footerContent.en },
  ];

  for (const s of settings) {
    const { error } = await supabase
      .from("site_settings")
      .upsert({ key: s.key, value: s.value }, { onConflict: "key" });

    if (error) {
      console.error(`  ❌ Error upserting setting ${s.key}:`, error);
    } else {
      console.log(`  ✅ Synced setting: ${s.key}`);
    }
  }
}
