/**
 * Shared analytics query helpers.
 *
 * These functions accept a Supabase client (already authenticated/built by the
 * caller) and a date range, and return structured data.
 *
 * Imported by:
 *  - src/app/admin/actions/analytics.ts  (Server Actions, uses withAdminAction)
 *  - src/app/admin/(dashboard)/page.tsx  (Server Component, uses createClient directly)
 *
 * Do NOT add "use server" here — this is a pure utility module.
 */

export interface AnalyticsDateRange {
  from: string;
  to: string;
}

export function getAttributionSource(
  landingPage: string | null,
  referrer: string | null
): string {
  if (landingPage) {
    try {
      const url = landingPage.startsWith("http")
        ? new URL(landingPage)
        : new URL(landingPage, "http://dummy.com");
      const utmSource = url.searchParams.get("utm_source");
      if (utmSource) return utmSource.charAt(0).toUpperCase() + utmSource.slice(1);
    } catch {
      // ignore malformed URLs
    }
  }

  if (referrer) {
    const r = referrer.toLowerCase();
    if (r.includes("google")) return "Organic Search (Google)";
    if (r.includes("bing")) return "Organic Search (Bing)";
    if (
      r.includes("facebook") ||
      r.includes("instagram") ||
      r.includes("linkedin") ||
      r.includes("twitter") ||
      r.includes("x.com")
    )
      return "Social Media";
    return referrer;
  }

  return "Direct";
}

export async function fetchKPIs(supabase: any, range: AnalyticsDateRange) {
  const [
    { count: sessionsCount },
    { count: pageViewsCount },
    { count: leadsCount },
    { count: eventsCount },
    { data: sessionVisitors },
  ] = await Promise.all([
    supabase
      .from("sessions")
      .select("id", { count: "exact", head: true })
      .gte("started_at", range.from)
      .lt("started_at", range.to),
    supabase
      .from("page_views")
      .select("id", { count: "exact", head: true })
      .gte("entered_at", range.from)
      .lt("entered_at", range.to),
    supabase
      .from("leads")
      .select("id", { count: "exact", head: true })
      .gte("created_at", range.from)
      .lt("created_at", range.to),
    supabase
      .from("analytics_events")
      .select("id", { count: "exact", head: true })
      .gte("created_at", range.from)
      .lt("created_at", range.to),
    supabase
      .from("sessions")
      .select("visitor_id")
      .gte("started_at", range.from)
      .lt("started_at", range.to),
  ]);

  const uniqueVisitors = new Set(
    (sessionVisitors || []).map((s: any) => s.visitor_id)
  ).size;
  const sessions = sessionsCount || 0;

  return {
    visitors: uniqueVisitors,
    sessions,
    pageViews: pageViewsCount || 0,
    leads: leadsCount || 0,
    events: eventsCount || 0,
    pagesPerSession:
      sessions > 0 ? ((pageViewsCount || 0) / sessions).toFixed(1) : "0.0",
    leadConversionRate:
      sessions > 0 ? (((leadsCount || 0) / sessions) * 100).toFixed(1) : "0.0",
  };
}

export async function fetchTrafficOverTime(supabase: any, range: AnalyticsDateRange) {
  const { data: sessions } = await supabase
    .from("sessions")
    .select("started_at, visitor_id")
    .gte("started_at", range.from)
    .lt("started_at", range.to);

  const { data: pageViews } = await supabase
    .from("page_views")
    .select("entered_at")
    .gte("entered_at", range.from)
    .lt("entered_at", range.to);

  const days: Record<string, { visitors: Set<string>; views: number }> = {};

  let current = new Date(range.from);
  const end = new Date(range.to);
  while (current < end) {
    const dayStr = current.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    days[dayStr] = { visitors: new Set(), views: 0 };
    current.setDate(current.getDate() + 1);
  }

  (sessions || []).forEach((s: any) => {
    if (!s.started_at) return;
    const dayStr = new Date(s.started_at).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    if (days[dayStr]) days[dayStr].visitors.add(s.visitor_id);
  });

  (pageViews || []).forEach((pv: any) => {
    if (!pv.entered_at) return;
    const dayStr = new Date(pv.entered_at).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    if (days[dayStr]) days[dayStr].views += 1;
  });

  return Object.keys(days).map((date) => ({
    date,
    visitors: days[date].visitors.size,
    views: days[date].views,
  }));
}

export async function fetchTrafficSources(supabase: any, range: AnalyticsDateRange) {
  const { data: sessions } = await supabase
    .from("sessions")
    .select("landing_page, referrer")
    .gte("started_at", range.from)
    .lt("started_at", range.to);

  const sourceCounts: Record<string, number> = {};

  (sessions || []).forEach((s: any) => {
    const source = getAttributionSource(s.landing_page, s.referrer);
    sourceCounts[source] = (sourceCounts[source] || 0) + 1;
  });

  return Object.keys(sourceCounts)
    .map((name) => ({ name, value: sourceCounts[name] }))
    .sort((a, b) => b.value - a.value);
}

export async function fetchTopPages(supabase: any, range: AnalyticsDateRange) {
  const { data: pageViews } = await supabase
    .from("page_views")
    .select("path")
    .gte("entered_at", range.from)
    .lt("entered_at", range.to);

  const counts: Record<string, number> = {};
  (pageViews || []).forEach((pv: any) => {
    const p = pv.path || "/";
    counts[p] = (counts[p] || 0) + 1;
  });

  return Object.keys(counts)
    .map((path) => ({ path, views: counts[path] }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);
}

export async function fetchVisitorList(supabase: any, range: AnalyticsDateRange) {
  const { data: sessions } = await supabase
    .from("sessions")
    .select("visitor_id, country, device_type, os, browser, landing_page, referrer")
    .gte("started_at", range.from)
    .lt("started_at", range.to)
    .order("started_at", { ascending: false });

  if (!sessions || sessions.length === 0) return [];

  const visitorIds = [...new Set(sessions.map((s: any) => s.visitor_id))].filter(Boolean);

  const { data: visitors } = await supabase
    .from("visitors")
    .select("*")
    .in("id", visitorIds);

  const { data: leads } = await supabase
    .from("leads")
    .select("id, name, email, visitor_id, status")
    .in("visitor_id", visitorIds);

  const visitorList = (visitors || []).map((v: any) => {
    const vSessions = sessions.filter((s: any) => s.visitor_id === v.id);
    const lastSession = vSessions[0];
    const lead = (leads || []).find((l: any) => l.visitor_id === v.id);

    return {
      id: v.id,
      first_seen_at: v.first_seen_at,
      source: getAttributionSource(lastSession?.landing_page, lastSession?.referrer),
      country: lastSession?.country || v.country || "Unknown",
      device: lastSession?.device_type || v.device_type || "Unknown",
      sessionsCount: vSessions.length,
      lead: lead ? { id: lead.id, name: lead.name, status: lead.status } : null,
    };
  });

  return visitorList.sort(
    (a: any, b: any) =>
      new Date(b.first_seen_at).getTime() - new Date(a.first_seen_at).getTime()
  );
}

export async function fetchVisitorBreakdown(supabase: any, range: AnalyticsDateRange) {
  const { data: sessions } = await supabase
    .from("sessions")
    .select("country, device_type, language")
    .gte("started_at", range.from)
    .lt("started_at", range.to);

  const breakdown = {
    countries: {} as Record<string, number>,
    devices: {} as Record<string, number>,
    languages: {} as Record<string, number>,
  };

  (sessions || []).forEach((s: any) => {
    const c = s.country || "Unknown";
    const d = s.device_type || "Unknown";
    const l = s.language || "Unknown";
    breakdown.countries[c] = (breakdown.countries[c] || 0) + 1;
    breakdown.devices[d] = (breakdown.devices[d] || 0) + 1;
    breakdown.languages[l] = (breakdown.languages[l] || 0) + 1;
  });

  return breakdown;
}

/** Convenience: build a date range for the last N days ending now. */
export function getLastNDaysRange(n: number): AnalyticsDateRange {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const from = new Date(startOfToday);
  from.setDate(from.getDate() - (n - 1));
  const to = new Date(startOfToday);
  to.setDate(to.getDate() + 1);
  return { from: from.toISOString(), to: to.toISOString() };
}
