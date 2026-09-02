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

const mockLeads: any[] = [
  {
    name: "Ahmed Hassan",
    email: "ahmed@example.com",
    phone: "+201012345678",
    company: "Tech Solutions",
    service: "Web Development",
    budget: "$10k - $25k",
    message: "We need a new corporate website with CMS capabilities.",
    source: "Contact Form",
    locale: "en",
    landing_page: "http://localhost:3000/en/contact",
    status: "new",
    metadata: {
      industry: "Technology",
      timeline: "1-3 months",
      contactMethod: "email",
      primaryServices: ["Web Development", "UI/UX Design"],
      goals: ["Increase conversions", "Modernize brand"]
    }
  },
  {
    name: "Sarah Kamel",
    email: "sarah.k@designco.com",
    phone: "+201122334455",
    company: "DesignCo",
    service: "Branding",
    budget: "$5k - $10k",
    message: "Looking for a complete brand refresh.",
    source: "Direct",
    locale: "ar",
    landing_page: "http://localhost:3000/ar",
    status: "contacted",
    internal_notes: "Left a voicemail on Sunday. Waiting for callback.",
    metadata: {
      industry: "Design",
      timeline: "ASAP",
      website: "https://designco.com"
    }
  },
  {
    name: "Mohammed Ali",
    email: "m.ali@startup.io",
    phone: "+971501234567",
    company: "Startup IO",
    service: "Marketing Strategy",
    budget: "$25k+",
    message: "We are launching a new product and need a full go-to-market strategy.",
    source: "LinkedIn Ad",
    locale: "en",
    landing_page: "http://localhost:3000/en",
    status: "qualified",
    metadata: {
      industry: "Fintech",
      primaryServices: ["Digital Marketing", "SEO"]
    }
  },
  {
    name: "Omar Farouk",
    email: "omar.f@retailgroup.net",
    phone: "+966551234567",
    company: "Retail Group",
    service: "E-Commerce",
    budget: "$10k - $25k",
    message: "Migrating from Magento to Shopify or custom solution.",
    source: "Google Search",
    locale: "ar",
    landing_page: "http://localhost:3000/ar/work",
    status: "won",
    metadata: {
      industry: "Retail",
      timeline: "3-6 months"
    }
  },
  {
    name: "Spam Bot",
    email: "buy.crypto@spam.com",
    phone: "+123456789",
    company: "Crypto Scam",
    service: "SEO",
    budget: "Under $5k",
    message: "Buy cheap crypto here!",
    source: "Contact Form",
    locale: "en",
    landing_page: "http://localhost:3000/en/contact",
    status: "spam",
    metadata: {
      industry: "Other"
    }
  }
];

async function seedLeads() {
  console.log("Seeding leads...");
  for (const lead of mockLeads) {
    const { error } = await supabase.from("leads").insert(lead);
    if (error) {
      console.error(`Error inserting lead ${lead.name}:`, error);
    } else {
      console.log(`Inserted lead: ${lead.name}`);
    }
  }
  console.log("Done seeding leads.");
}

seedLeads();
