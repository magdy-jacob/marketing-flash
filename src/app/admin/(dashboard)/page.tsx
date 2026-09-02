import React from "react";
import { Users, FileText, LayoutDashboard, Mail, ArrowUpRight, Minus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, DataTable } from "@/components/admin/ui";
import { StatCard } from "@/components/admin/ui/StatCard";
import { OverviewChart } from "./OverviewChart";
import { createClient } from "@/lib/supabase/server";
import {
  fetchKPIs,
  fetchTrafficOverTime,
  fetchTopPages,
  getLastNDaysRange,
} from "@/lib/analytics-queries";

// Always render fresh — this is the live admin overview.
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const range30 = getLastNDaysRange(30);
  const range7 = getLastNDaysRange(7);

  // Use the same shared helper layer as getAnalyticsDashboardData — no duplication.
  const supabase = (await createClient()) as any;

  const [kpis30, kpis7, trafficOverTime, topPages] = await Promise.all([
    fetchKPIs(supabase, range30),
    fetchKPIs(supabase, range7),
    fetchTrafficOverTime(supabase, range7),
    fetchTopPages(supabase, range30),
  ]);

  // Recent leads (last 10)
  const { data: recentLeads } = await supabase
    .from("leads")
    .select("id, name, company, service, status, created_at, locale")
    .order("created_at", { ascending: false })
    .limit(10);

  // Week-over-week trends: compare last 7 days vs previous 7 days
  const range7prev = getLastNDaysRange(14);
  const kpisPrev7 = await fetchKPIs(supabase, {
    from: range7prev.from,
    to: range7.from,
  });

  function trend(current: number, prev: number) {
    if (prev === 0) return current > 0 ? "+100%" : "—";
    const pct = ((current - prev) / prev) * 100;
    return (pct >= 0 ? "+" : "") + pct.toFixed(1) + "%";
  }
  function trendUp(current: number, prev: number) {
    return current >= prev;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2">Dashboard</h1>
        <p className="text-brand-gray">
          Live overview · Last 30 days vs previous 7 days comparison
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Unique Visitors"
          value={kpis30.visitors.toLocaleString()}
          icon={<Users className="h-5 w-5" />}
          trend={trend(kpis7.visitors, kpisPrev7.visitors)}
          trendUp={trendUp(kpis7.visitors, kpisPrev7.visitors)}
        />
        <StatCard
          title="Sessions"
          value={kpis30.sessions.toLocaleString()}
          icon={<LayoutDashboard className="h-5 w-5" />}
          trend={trend(kpis7.sessions, kpisPrev7.sessions)}
          trendUp={trendUp(kpis7.sessions, kpisPrev7.sessions)}
        />
        <StatCard
          title="Page Views"
          value={kpis30.pageViews.toLocaleString()}
          icon={<FileText className="h-5 w-5" />}
          trend={trend(kpis7.pageViews, kpisPrev7.pageViews)}
          trendUp={trendUp(kpis7.pageViews, kpisPrev7.pageViews)}
        />
        <StatCard
          title="Leads (30d)"
          value={kpis30.leads.toLocaleString()}
          icon={<Mail className="h-5 w-5" />}
          trend={trend(kpis7.leads, kpisPrev7.leads)}
          trendUp={trendUp(kpis7.leads, kpisPrev7.leads)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Chart — last 7 days */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Visitors & Page Views — Last 7 Days</CardTitle>
          </CardHeader>
          <CardContent>
            <OverviewChart data={trafficOverTime} />
          </CardContent>
        </Card>

        {/* Recent Leads */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5 mt-2">
              {(recentLeads || []).length === 0 && (
                <p className="text-brand-gray text-sm">No leads yet.</p>
              )}
              {(recentLeads || []).map((lead: any) => (
                <div key={lead.id} className="flex gap-3 items-start">
                  <div className="relative mt-1 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand-black-pure/50 ring-1 ring-brand-gray/20">
                    <Mail className="h-4 w-4 text-brand-orange" />
                  </div>
                  <div className="flex-auto min-w-0">
                    <p className="text-sm text-brand-white leading-5 truncate">
                      {lead.name || "Anonymous"}
                      {lead.company ? ` · ${lead.company}` : ""}
                    </p>
                    <p className="text-xs text-brand-gray/60 mt-0.5">
                      {lead.service || "—"} ·{" "}
                      {new Date(lead.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <span
                    className={`flex-shrink-0 mt-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                      lead.status === "new"
                        ? "bg-brand-orange/20 text-brand-orange"
                        : lead.status === "qualified"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-brand-gray/10 text-brand-gray"
                    }`}
                  >
                    {lead.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Pages */}
      <Card>
        <CardHeader>
          <CardTitle>Top Pages — Last 30 Days</CardTitle>
        </CardHeader>
        <div className="p-0">
          <DataTable
            className="border-0 rounded-none border-t border-brand-gray/10"
            data={topPages.map((p) => ({
              ...p,
              trend: "+",
            }))}
            columns={[
              { header: "Path", accessorKey: "path" },
              { header: "Views", accessorKey: "views", className: "text-right" },
              {
                header: "Trend",
                className: "text-right",
                cell: () => (
                  <div className="flex items-center justify-end gap-1">
                    <ArrowUpRight className="h-3 w-3 text-green-400" />
                  </div>
                ),
              },
            ]}
          />
        </div>
      </Card>

      {/* Lead Conversion Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Lead Conversion Rate</CardTitle></CardHeader>
          <CardContent>
            <p className="text-3xl font-black text-brand-orange">{kpis30.leadConversionRate}%</p>
            <p className="text-xs text-brand-gray mt-1">Leads / Sessions · 30d</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Pages / Session</CardTitle></CardHeader>
          <CardContent>
            <p className="text-3xl font-black text-brand-white">{kpis30.pagesPerSession}</p>
            <p className="text-xs text-brand-gray mt-1">Avg pages per session · 30d</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Events</CardTitle></CardHeader>
          <CardContent>
            <p className="text-3xl font-black text-brand-white">{kpis30.events.toLocaleString()}</p>
            <p className="text-xs text-brand-gray mt-1">Analytics events tracked · 30d</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
