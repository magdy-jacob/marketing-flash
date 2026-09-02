"use server";

import { createClient } from "@/lib/supabase/server";
import { withAdminAction } from "@/lib/auth-utils";
import {
  AnalyticsDateRange,
  fetchKPIs,
  fetchTrafficOverTime,
  fetchTrafficSources,
  fetchTopPages,
  fetchVisitorBreakdown,
  fetchVisitorList,
} from "@/lib/analytics-queries";

// Re-export the interface so callers don't need two imports
export type { AnalyticsDateRange };

export const getAnalyticsDashboardData = async (range: AnalyticsDateRange) => {
  return withAdminAction(async () => {
    const supabase = (await createClient()) as any;

    const [kpis, trafficOverTime, trafficSources, topPages, visitorBreakdown, visitorList] =
      await Promise.all([
        fetchKPIs(supabase, range),
        fetchTrafficOverTime(supabase, range),
        fetchTrafficSources(supabase, range),
        fetchTopPages(supabase, range),
        fetchVisitorBreakdown(supabase, range),
        fetchVisitorList(supabase, range),
      ]);

    return { kpis, trafficOverTime, trafficSources, topPages, visitorBreakdown, visitorList };
  });
};

export const getVisitorJourney = async (visitorId: string) => {
  return withAdminAction(async () => {
    const supabase = (await createClient()) as any;

    const [
      { data: visitor },
      { data: sessions },
      { data: pageViews },
      { data: events },
      { data: leads },
    ] = await Promise.all([
      supabase.from("visitors").select("*").eq("id", visitorId).single(),
      supabase
        .from("sessions")
        .select("*")
        .eq("visitor_id", visitorId)
        .order("started_at", { ascending: true }),
      supabase
        .from("page_views")
        .select("*")
        .eq("visitor_id", visitorId)
        .order("entered_at", { ascending: true }),
      supabase
        .from("analytics_events")
        .select("*")
        .eq("visitor_id", visitorId)
        .order("created_at", { ascending: true }),
      supabase.from("leads").select("*").eq("visitor_id", visitorId),
    ]);

    return {
      visitor,
      sessions: sessions || [],
      pageViews: pageViews || [],
      events: events || [],
      leads: leads || [],
    };
  });
};
