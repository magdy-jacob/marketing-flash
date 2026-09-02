import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import path from "path";

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Import static data
import { homeContent as arHome } from "../src/data/ar/home";
import { homeContent as enHome } from "../src/data/en/home";
import { aboutContent as arAbout } from "../src/data/ar/about";
import { aboutContent as enAbout } from "../src/data/en/about";
import { contactContent as arContact } from "../src/data/ar/contact";
import { contactContent as enContact } from "../src/data/en/contact";
import { workContent as arWork } from "../src/data/ar/work";
import { workContent as enWork } from "../src/data/en/work";

import { navigationContent as arNavigation } from "../src/data/ar/navigation";
import { navigationContent as enNavigation } from "../src/data/en/navigation";
import { footerContent as arFooter } from "../src/data/ar/footer";
import { footerContent as enFooter } from "../src/data/en/footer";
import { siteConfig } from "../src/data/siteConfig";

async function upsertPage(slug: string, pageType: string, arData: any, enData: any) {
  console.log(`Upserting page: ${slug}...`);
  
  // Upsert page
  const { data: page, error: pageError } = await supabase
    .from("pages")
    .upsert(
      { slug, page_type: pageType, is_published: true },
      { onConflict: "slug" }
    )
    .select("id")
    .single();

  if (pageError || !page) {
    console.error(`Error upserting page ${slug}:`, pageError);
    return;
  }

  // Upsert translations
  const translations = [
    { page_id: page.id, locale: "ar", title: slug, content: arData },
    { page_id: page.id, locale: "en", title: slug, content: enData }
  ];

  for (const trans of translations) {
    const { error: transError } = await supabase
      .from("page_translations")
      .upsert(trans, { onConflict: "page_id,locale" });

    if (transError) {
      console.error(`Error upserting ${trans.locale} translation for ${slug}:`, transError);
    }
  }
}

async function seedPages() {
  await upsertPage("home", "home", arHome, enHome);
  await upsertPage("about", "about", arAbout, enAbout);
  await upsertPage("contact", "contact", arContact, enContact);
  await upsertPage("work", "work", arWork, enWork);
}

async function seedProjects() {
  console.log("Upserting projects...");
  const arProjects = arWork.selectedWork.projects;
  const enProjects = enWork.selectedWork.projects;

  for (let i = 0; i < arProjects.length; i++) {
    const arP = arProjects[i];
    const enP = enProjects.find((p) => p.slug === arP.slug) || enProjects[i];

    // Upsert project
    const { data: proj, error: projError } = await supabase
      .from("projects")
      .upsert(
        { 
          slug: arP.slug, 
          status: "published", 
          cover_image_url: arP.image,
          client_name: arP.client,
          category: arP.category,
          sort_order: parseInt(arP.number) || i
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single();

    if (projError || !proj) {
      console.error(`Error upserting project ${arP.slug}:`, projError);
      continue;
    }

    // Upsert translations
    const translations = [
      {
        project_id: proj.id,
        locale: "ar",
        title: arP.title,
        short_description: arP.summary,
        description: arP.description,
        content: arP // Store entire project JSON to preserve structure
      },
      {
        project_id: proj.id,
        locale: "en",
        title: enP.title,
        short_description: enP.summary,
        description: enP.description,
        content: enP
      }
    ];

    for (const trans of translations) {
      const { error: transError } = await supabase
        .from("project_translations")
        .upsert(trans, { onConflict: "project_id,locale" });

      if (transError) {
        console.error(`Error upserting translation for project ${arP.slug}:`, transError);
      }
    }
  }
}

async function seedServices() {
  console.log("Upserting services...");
  const arServices = arHome.services.items;
  const enServices = enHome.services.items;

  for (let i = 0; i < arServices.length; i++) {
    const arS = arServices[i];
    const enS = enServices.find((s) => s.id === arS.id) || enServices[i];

    const { data: service, error: srvError } = await supabase
      .from("services")
      .upsert(
        { slug: arS.id, is_active: true, sort_order: i },
        { onConflict: "slug" }
      )
      .select("id")
      .single();

    if (srvError || !service) {
      console.error(`Error upserting service ${arS.id}:`, srvError);
      continue;
    }

    const translations = [
      { service_id: service.id, locale: "ar", name: arS.title, description: arS.description, content: arS },
      { service_id: service.id, locale: "en", name: enS.title, description: enS.description, content: enS }
    ];

    for (const trans of translations) {
      await supabase.from("service_translations").upsert(trans, { onConflict: "service_id,locale" });
    }
  }
}

async function seedTeam() {
  console.log("Upserting team...");
  const arTeam = arHome.team.members;
  const enTeam = enHome.team.members;

  for (let i = 0; i < arTeam.length; i++) {
    const arM = arTeam[i];
    const enM = enTeam.find((m) => m.id === arM.id) || enTeam[i];

    let { data: member } = await supabase.from("team_members").select("id").eq("name", arM.name).single();
    
    if (!member) {
      const { data: newMember, error } = await supabase
        .from("team_members")
        .insert({ name: arM.name, image_url: arM.image, sort_order: i, is_active: true })
        .select("id")
        .single();
      
      if (error) {
        console.error("Error creating team member:", error);
        continue;
      }
      member = newMember;
    } else {
      // update sort order if exists
      await supabase.from("team_members").update({ sort_order: i, image_url: arM.image }).eq("id", member.id);
    }

    const translations = [
      { team_member_id: member.id, locale: "ar", role: arM.role },
      { team_member_id: member.id, locale: "en", role: enM.role }
    ];

    for (const trans of translations) {
      await supabase.from("team_member_translations").upsert(trans, { onConflict: "team_member_id,locale" });
    }
  }
}

async function seedFaqs() {
  console.log("Upserting FAQs...");
  const arFaqs = arContact.faq.questions;
  const enFaqs = enContact.faq.questions;

  for (let i = 0; i < arFaqs.length; i++) {
    const arF = arFaqs[i];
    const enF = enFaqs[i];

    // we will use question text as unique lookup
    let { data: faqRes } = await supabase
      .from("faq_translations")
      .select("faq_id")
      .eq("question", arF.q)
      .eq("locale", "ar")
      .single();

    let faq;
    if (faqRes) {
      faq = { id: faqRes.faq_id };
      await supabase.from("faqs").update({ sort_order: i }).eq("id", faq.id);
    } else {
      const { data: newFaq, error } = await supabase
        .from("faqs")
        .insert({ sort_order: i, is_active: true })
        .select("id")
        .single();
      if (error || !newFaq) {
        console.error("error creating FAQ", error);
        continue;
      }
      faq = newFaq;
    }

    const translations = [
      { faq_id: faq.id, locale: "ar", question: arF.q, answer: arF.a },
      { faq_id: faq.id, locale: "en", question: enF.q, answer: enF.a }
    ];

    for (const trans of translations) {
      await supabase.from("faq_translations").upsert(trans, { onConflict: "faq_id,locale" });
    }
  }
}

async function seedSettings() {
  console.log("Upserting site settings...");
  const settings = [
    { key: "socials", value: siteConfig.socials },
    { key: "contact", value: siteConfig.contact },
    { key: "navigation_ar", value: arNavigation },
    { key: "navigation_en", value: enNavigation },
    { key: "footer_ar", value: arFooter },
    { key: "footer_en", value: enFooter },
  ];

  for (const s of settings) {
    await supabase.from("site_settings").upsert(s as any, { onConflict: "key" });
  }
}

async function seedSections() {
  console.log("Upserting sections...");
  
  const pages = [
    {
      slug: "home",
      sections: [
        { key: "hero", type: "hero", ar: arHome.hero, en: enHome.hero },
        { key: "intro", type: "text", ar: arHome.intro, en: enHome.intro },
        { key: "statement", type: "statement", ar: arHome.statement, en: enHome.statement },
        { key: "howWeThink", type: "process", ar: arHome.howWeThink, en: enHome.howWeThink },
        { key: "services", type: "services", ar: { ...arHome.services, items: [] }, en: { ...enHome.services, items: [] } },
        { key: "work", type: "projects", ar: { ...arHome.work, projects: [] }, en: { ...enHome.work, projects: [] } },
        { key: "team", type: "team", ar: { ...arHome.team, members: [] }, en: { ...enHome.team, members: [] } },
        { key: "stats", type: "stats", ar: arHome.stats, en: enHome.stats },
        { key: "finalStatement", type: "statement", ar: arHome.finalStatement, en: enHome.finalStatement },
        { key: "cta", type: "cta", ar: arHome.cta, en: enHome.cta }
      ]
    },
    {
      slug: "about",
      sections: [
        { key: "hero", type: "hero", ar: arAbout.hero, en: enAbout.hero },
        { key: "story", type: "text", ar: arAbout.story, en: enAbout.story },
        { key: "ourStory", type: "text", ar: arAbout.ourStory, en: enAbout.ourStory },
        { key: "journey", type: "process", ar: arAbout.journey, en: enAbout.journey },
        { key: "philosophy", type: "process", ar: arAbout.philosophy, en: enAbout.philosophy },
        { key: "capabilities", type: "services", ar: arAbout.capabilities, en: enAbout.capabilities },
        { key: "beliefsDark", type: "statement", ar: arAbout.beliefsDark, en: enAbout.beliefsDark },
        { key: "workTogether", type: "process", ar: arAbout.workTogether, en: enAbout.workTogether },
        { key: "results", type: "stats", ar: arAbout.results, en: enAbout.results },
        { key: "memory", type: "statement", ar: arAbout.memory, en: enAbout.memory },
        { key: "cta", type: "cta", ar: arAbout.cta, en: enAbout.cta }
      ]
    },
    {
      slug: "contact",
      sections: [
        { key: "hero", type: "hero", ar: arContact.hero, en: enContact.hero },
        { key: "beforeWeTalk", type: "text", ar: arContact.beforeWeTalk, en: enContact.beforeWeTalk },
        { key: "inquiry", type: "contact", ar: arContact.inquiry, en: enContact.inquiry },
        { key: "process", type: "process", ar: arContact.process, en: enContact.process },
        { key: "contactInfo", type: "contact_info", ar: arContact.contactInfo, en: enContact.contactInfo },
        { key: "faq", type: "faq", ar: { ...arContact.faq, questions: [] }, en: { ...enContact.faq, questions: [] } },
        { key: "closingMessage", type: "statement", ar: arContact.closingMessage, en: enContact.closingMessage }
      ]
    },
    {
      slug: "work",
      sections: [
        { key: "hero", type: "hero", ar: arWork.hero, en: enWork.hero },
        { key: "brandSystem", type: "process", ar: arWork.brandSystem, en: enWork.brandSystem },
        { key: "processAfterPublishing", type: "process", ar: arWork.processAfterPublishing, en: enWork.processAfterPublishing },
        { key: "selectedWork", type: "projects", ar: { ...arWork.selectedWork, projects: [] }, en: { ...enWork.selectedWork, projects: [] } },
        { key: "results", type: "stats", ar: arWork.results, en: enWork.results },
        { key: "statement", type: "statement", ar: arWork.statement, en: enWork.statement }
      ]
    }
  ];

  for (const page of pages) {
    const { data: pageRecord } = await supabase.from("pages").select("id").eq("slug", page.slug).single();
    if (!pageRecord) {
      console.error(`Page ${page.slug} not found`);
      continue;
    }

    for (let i = 0; i < page.sections.length; i++) {
      const sec = page.sections[i];
      
      const { data: section, error: secError } = await supabase
        .from("sections")
        .upsert(
          { 
            page_id: pageRecord.id, 
            section_key: sec.key, 
            section_type: sec.type, 
            sort_order: i, 
            is_visible: true 
          },
          { onConflict: "page_id,section_key" }
        )
        .select("id")
        .single();
        
      if (secError || !section) {
        console.error(`Error upserting section ${sec.key}:`, secError);
        continue;
      }

      const translations = [
        { section_id: section.id, locale: "ar", content: sec.ar },
        { section_id: section.id, locale: "en", content: sec.en }
      ];

      for (const trans of translations) {
        await supabase.from("section_translations").upsert(trans, { onConflict: "section_id,locale" });
      }
    }
  }
}

const DEMO_MEDIA_ID_1 = "11111111-1111-4111-8111-111111111111";
const DEMO_MEDIA_ID_2 = "11111111-1111-4111-8111-111111111112";

const DEMO_VISITOR_ID_1 = "22222222-2222-4222-8222-222222222221";
const DEMO_VISITOR_ID_2 = "22222222-2222-4222-8222-222222222222";

const DEMO_SESSION_ID_1 = "33333333-3333-4333-8333-333333333331";
const DEMO_SESSION_ID_2 = "33333333-3333-4333-8333-333333333332";

const DEMO_LEAD_ID_1 = "44444444-4444-4444-8444-444444444441";
const DEMO_LEAD_ID_2 = "44444444-4444-4444-8444-444444444442";
const DEMO_LEAD_ID_3 = "44444444-4444-4444-8444-444444444443";

async function seedMedia() {
  console.log("Upserting demo media...");
  const mediaItems = [
    {
      id: DEMO_MEDIA_ID_1,
      file_name: "demo-image-1.jpg",
      storage_path: "demo/demo-image-1.jpg",
      public_url: "https://example.com/demo-image-1.jpg",
      file_type: "image",
      mime_type: "image/jpeg",
      file_size: 102400,
      alt_ar: "صورة تجريبية 1",
      alt_en: "Demo Image 1",
      created_by: null
    },
    {
      id: DEMO_MEDIA_ID_2,
      file_name: "demo-document-1.pdf",
      storage_path: "demo/demo-document-1.pdf",
      public_url: "https://example.com/demo-document-1.pdf",
      file_type: "document",
      mime_type: "application/pdf",
      file_size: 512000,
      alt_ar: "مستند تجريبي 1",
      alt_en: "Demo Document 1",
      created_by: null
    }
  ];

  for (const item of mediaItems) {
    const { error } = await supabase.from("media").upsert(item);
    if (error) console.error("Error upserting media:", error);
  }
}

async function seedAnalytics() {
  console.log("Upserting demo analytics...");
  const now = new Date();
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  const visitors = [
    {
      id: DEMO_VISITOR_ID_1,
      anonymous_id: "demo-anon-1",
      first_seen_at: yesterday.toISOString(),
      last_seen_at: now.toISOString(),
      first_referrer: "https://google.com",
      first_landing_page: "/",
      device_type: "desktop",
      browser: "Chrome",
      os: "Windows",
      country: "SA",
      language: "ar"
    },
    {
      id: DEMO_VISITOR_ID_2,
      anonymous_id: "demo-anon-2",
      first_seen_at: now.toISOString(),
      last_seen_at: now.toISOString(),
      first_referrer: "https://twitter.com",
      first_landing_page: "/about",
      device_type: "mobile",
      browser: "Safari",
      os: "iOS",
      country: "AE",
      language: "en"
    }
  ];

  for (const v of visitors) {
    const { error } = await supabase.from("visitors").upsert(v);
    if (error) console.error("Error upserting visitor:", error);
  }

  const sessions = [
    {
      id: DEMO_SESSION_ID_1,
      visitor_id: DEMO_VISITOR_ID_1,
      started_at: yesterday.toISOString(),
      last_activity_at: yesterday.toISOString(),
      ended_at: yesterday.toISOString(),
      landing_page: "/",
      exit_page: "/contact",
      referrer: "https://google.com",
      device_type: "desktop",
      browser: "Chrome",
      os: "Windows",
      country: "SA",
      language: "ar"
    },
    {
      id: DEMO_SESSION_ID_2,
      visitor_id: DEMO_VISITOR_ID_2,
      started_at: now.toISOString(),
      last_activity_at: now.toISOString(),
      ended_at: now.toISOString(),
      landing_page: "/about",
      exit_page: "/about",
      referrer: "https://twitter.com",
      device_type: "mobile",
      browser: "Safari",
      os: "iOS",
      country: "AE",
      language: "en"
    }
  ];

  for (const s of sessions) {
    const { error } = await supabase.from("sessions").upsert(s);
    if (error) console.error("Error upserting session:", error);
  }

  const pageViews = [
    {
      id: "55555555-5555-4555-8555-555555555551",
      session_id: DEMO_SESSION_ID_1,
      visitor_id: DEMO_VISITOR_ID_1,
      path: "/",
      page_title: "Home",
      locale: "ar",
      entered_at: yesterday.toISOString(),
      left_at: new Date(yesterday.getTime() + 60000).toISOString(),
      duration_seconds: 60
    },
    {
      id: "55555555-5555-4555-8555-555555555552",
      session_id: DEMO_SESSION_ID_1,
      visitor_id: DEMO_VISITOR_ID_1,
      path: "/contact",
      page_title: "Contact",
      locale: "ar",
      entered_at: new Date(yesterday.getTime() + 60000).toISOString(),
      left_at: new Date(yesterday.getTime() + 120000).toISOString(),
      duration_seconds: 60
    },
    {
      id: "55555555-5555-4555-8555-555555555553",
      session_id: DEMO_SESSION_ID_2,
      visitor_id: DEMO_VISITOR_ID_2,
      path: "/about",
      page_title: "About",
      locale: "en",
      entered_at: now.toISOString(),
      left_at: new Date(now.getTime() + 150000).toISOString(),
      duration_seconds: 150
    }
  ];

  for (const pv of pageViews) {
    const { error } = await supabase.from("page_views").upsert(pv);
    if (error) console.error("Error upserting page view:", error);
  }

  const analyticsEvents = [
    {
      id: "66666666-6666-4666-8666-666666666661",
      session_id: DEMO_SESSION_ID_1,
      visitor_id: DEMO_VISITOR_ID_1,
      event_name: "form_submit",
      event_data: { formId: "contact" },
      path: "/contact",
      created_at: new Date(yesterday.getTime() + 90000).toISOString()
    }
  ];

  for (const ev of analyticsEvents) {
    const { error } = await supabase.from("analytics_events").upsert(ev);
    if (error) console.error("Error upserting analytics event:", error);
  }
}

async function seedLeads() {
  console.log("Upserting demo leads...");
  const leads: any[] = [
    {
      id: DEMO_LEAD_ID_1,
      name: "Ahmed Mohammed",
      email: "ahmed@example.com",
      phone: "+966500000000",
      company: "Tech Corp",
      service: "web-development",
      budget: "10k-50k",
      message: "Looking for a new corporate website.",
      source: "Google",
      locale: "ar",
      landing_page: "/",
      status: "new",
      visitor_id: DEMO_VISITOR_ID_1,
      session_id: DEMO_SESSION_ID_1
    },
    {
      id: DEMO_LEAD_ID_2,
      name: "Sarah Smith",
      email: "sarah@example.com",
      phone: "+971500000000",
      company: "Design Studio",
      service: "branding",
      budget: "under-10k",
      message: "Need a new logo.",
      source: "Direct",
      locale: "en",
      landing_page: "/about",
      status: "contacted",
      visitor_id: DEMO_VISITOR_ID_2,
      session_id: DEMO_SESSION_ID_2
    },
    {
      id: DEMO_LEAD_ID_3,
      name: "Omar Ali",
      email: "omar@example.com",
      phone: "+96510000000",
      company: "Startup Co",
      service: "digital-marketing",
      budget: "50k-plus",
      message: "Full digital marketing campaign needed.",
      source: "LinkedIn",
      locale: "ar",
      landing_page: "/services",
      status: "qualified",
      visitor_id: null,
      session_id: null
    }
  ];

  for (const lead of leads) {
    const { error } = await supabase.from("leads").upsert(lead);
    if (error) console.error("Error upserting lead:", error);
  }
}

async function seedActivityLogs() {
  console.log("Upserting demo activity logs...");
  const logs: any[] = [
    {
      id: "77777777-7777-4777-8777-777777777771",
      admin_id: null,
      action: "updated_page",
      entity_type: "page",
      entity_id: null,
      metadata: { changes: ["title", "description"] }
    },
    {
      id: "77777777-7777-4777-8777-777777777772",
      admin_id: null,
      action: "deleted_media",
      entity_type: "media",
      entity_id: null,
      metadata: { file_name: "old-logo.png" }
    }
  ];

  for (const log of logs) {
    const { error } = await supabase.from("activity_logs").upsert(log);
    if (error) console.error("Error upserting activity log:", error);
  }
}

async function run() {
  try {
    await seedPages();
    await seedProjects();
    await seedServices();
    await seedTeam();
    await seedFaqs();
    await seedSettings();
    await seedSections();

    // Demo data for analytics, CRM, etc.
    await seedMedia();
    await seedAnalytics();
    await seedLeads();
    await seedActivityLogs();

    console.log("Seeding completed successfully!");
  } catch (error) {
    console.error("Seeding failed:", error);
  }
}

run();
