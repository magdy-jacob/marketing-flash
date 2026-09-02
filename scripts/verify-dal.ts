import * as dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

// Mock createClient to work outside Next.js request context
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
jestMockNextHeaders();
jestMockSupabaseServer();

function jestMockNextHeaders() {
  const nextHeaders = require("next/headers");
  nextHeaders.cookies = () => ({
    getAll: () => [],
    setAll: () => {},
  });
}

function jestMockSupabaseServer() {
  const supabaseServer = require("../src/lib/supabase/server");
  supabaseServer.createClient = async () => {
    return createSupabaseClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  };
}

import { getHomeContent, getNavigation, getFooter } from "../src/lib/api";

async function run() {
  try {
    const arHome = await getHomeContent("ar");
    console.log("Arabic Home Content Hero:", arHome.hero.titleTop);

    const enHome = await getHomeContent("en");
    console.log("English Home Content Hero:", enHome.hero.titleTop);

    const nav = await getNavigation("ar");
    console.log("Arabic Nav Links Count:", nav.links.length);

    console.log("DAL verification passed!");
  } catch (error) {
    console.error("DAL verification failed:", error);
  }
}

run();
