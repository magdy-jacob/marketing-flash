import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing keys");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  console.log("Testing site_settings...");
  const { data: settings, error: sErr } = await supabase.from("site_settings").select("*");
  if (sErr) console.error("Settings Error:", sErr);
  else console.log("Settings count:", settings?.length);

  console.log("Testing sections...");
  const { data: sections, error: err } = await supabase
    .from("sections")
    .select(`
      key,
      sort_order,
      section_translations (
        content
      )
    `)
    .eq("page_slug", "home")
    .eq("section_translations.locale", "ar")
    .order("sort_order", { ascending: true });

  if (err) console.error("Sections Error:", err);
  else console.log("Sections count:", sections?.length);
}

test();
