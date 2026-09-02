import { createClient } from "@supabase/supabase-js";
import { workContent as enWorkContent } from "../src/data/en/work";
import { workContent as arWorkContent } from "../src/data/ar/work";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function run() {
  console.log("Starting migration...");

  const enProjects = enWorkContent.selectedWork.projects;
  const arProjects = arWorkContent.selectedWork.projects;

  for (let i = 0; i < enProjects.length; i++) {
    const enProj = enProjects[i];
    const arProj = arProjects.find(p => p.slug === enProj.slug) || enProj;

    console.log(`Migrating: ${enProj.slug}`);

    // Check if exists
    const { data: existing } = await supabase.from("projects").select("id").eq("slug", enProj.slug).maybeSingle();

    let projectId = existing?.id;

    if (!projectId) {
      const { data, error } = await supabase.from("projects").insert({
        slug: enProj.slug,
        client_name: enProj.client,
        category: enProj.category,
        project_year: new Date().getFullYear(),
        status: "published",
        featured: i < 3,
        sort_order: i + 1,
        cover_image_url: enProj.image,
        published_at: new Date().toISOString()
      }).select().single();
      
      if (error) {
        console.error("Error creating project", error);
        continue;
      }
      projectId = data.id;
    }

    const buildContent = (proj: any) => ({
      clientLogo: proj.clientLogo,
      services: proj.services,
      timeline: proj.timeline,
      market: proj.market,
      problem: proj.problem,
      discovery: proj.discovery,
      solutionProcess: proj.solutionProcess,
      creativeDirections: proj.creativeDirections,
      designGallery: proj.designGallery,
      reels: proj.reels,
      metaPerformance: proj.metaPerformance,
    });

    await supabase.from("project_translations").delete().eq("project_id", projectId);
    
    await supabase.from("project_translations").insert([
      {
        project_id: projectId,
        locale: "en",
        title: enProj.title,
        short_description: enProj.summary,
        description: enProj.description,
        results: enProj.result,
        content: buildContent(enProj)
      },
      {
        project_id: projectId,
        locale: "ar",
        title: arProj.title,
        short_description: arProj.summary,
        description: arProj.description,
        results: arProj.result,
        content: buildContent(arProj)
      }
    ]);

    // Also migrate images to project_media if designGallery exists
    if (enProj.designGallery && enProj.designGallery.length > 0) {
      for (const item of enProj.designGallery) {
        // Skip if already in media
        const { data: mediaExists } = await supabase.from("project_media").select("id").eq("project_id", projectId).eq("storage_path", item.image).maybeSingle();
        
        if (!mediaExists) {
          await supabase.from("project_media").insert({
            project_id: projectId,
            media_type: "design_gallery",
            storage_path: item.image,
            public_url: item.image,
            sort_order: 0
          });
        }
      }
    }
  }

  console.log("Migration complete!");
}

run().catch(console.error);
