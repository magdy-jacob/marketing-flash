import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function run() {
  const { data: pages } = await supabase.from('pages').select('*');
  console.log("PAGES:", pages?.map(p => p.slug));

  const { data: sections } = await supabase.from('sections').select('id, section_type, section_key, page_id');
  console.log("SECTION TYPES:", [...new Set(sections?.map((s: any) => s.section_type))]);
  
  // Try to inspect the shape of content for one example of each type
  const shapes: any = {};
  for (const s of sections || []) {
    if (!shapes[s.section_type]) {
      const trans = await supabase.from('section_translations').select('content').eq('section_id', s.id).limit(1).maybeSingle();
      if (trans.data) {
        shapes[s.section_type] = Object.keys(trans.data.content);
      }
    }
  }
  
  console.log("\nSHAPES:", JSON.stringify(shapes, null, 2));
}

run();
