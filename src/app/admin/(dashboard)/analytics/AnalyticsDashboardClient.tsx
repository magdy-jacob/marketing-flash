"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/admin/ui";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Users, MousePointer, Activity, TrendingUp, MonitorSmartphone, Map } from "lucide-react";
import { VisitorJourneyDrawer } from "@/components/admin/analytics/VisitorJourneyDrawer";
import { formatDateForDisplay } from "@/lib/date-utils";

const COLORS = ['#ef8819', '#f3a148', '#8C8C8C', '#5C5C5C', '#333333'];

export function AnalyticsDashboardClient({ initialData, error, dateRange, currentRangeParam }: any) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedVisitorId, setSelectedVisitorId] = useState<string | null>(null);

  const handleRangeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    params.set('range', val);
    router.push(`?${params.toString()}`);
  };

  if (error) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl text-red-500 mb-2">Error loading analytics</h2>
        <p className="text-brand-gray">{error}</p>
      </div>
    );
  }

  if (!initialData) {
    return <div className="p-10 text-brand-gray text-center">Loading...</div>;
  }

  const { kpis, trafficOverTime, trafficSources, topPages, visitorBreakdown, visitorList } = initialData;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1a1f26] border border-[#2e363b] p-3 rounded-lg shadow-xl">
          <p className="text-brand-gray text-xs mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2">Analytics</h1>
          <p className="text-brand-gray text-sm">
            Deep dive into website performance from {formatDateForDisplay(dateRange.from)} to {formatDateForDisplay(dateRange.to)}.
          </p>
        </div>
        <select 
          value={currentRangeParam}
          onChange={handleRangeChange}
          className="bg-brand-black-pure border border-brand-gray/20 text-brand-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-brand-orange w-full md:w-auto"
        >
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="last_7_days">Last 7 days</option>
          <option value="last_30_days">Last 30 days</option>
          <option value="last_90_days">Last 90 days</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: "Unique Visitors", value: kpis.visitors },
          { label: "Total Sessions", value: kpis.sessions },
          { label: "Page Views", value: kpis.pageViews },
          { label: "Leads", value: kpis.leads },
          { label: "Pages / Session", value: kpis.pagesPerSession },
          { label: "Lead Conversion", value: `${kpis.leadConversionRate}%` }
        ].map((stat, i) => (
          <div key={i} className="bg-brand-black-pure border border-brand-gray/10 rounded-xl p-4">
            <p className="text-brand-gray text-xs font-medium uppercase tracking-wider mb-2">{stat.label}</p>
            <p className="text-2xl font-bricolage text-brand-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Traffic Overview</CardTitle>
            </CardHeader>
            <CardContent>
              {trafficOverTime.length > 0 ? (
                <div className="h-[300px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trafficOverTime}>
                      <defs>
                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef8819" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#ef8819" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8C8C8C" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8C8C8C" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#2e363b" vertical={false} />
                      <XAxis dataKey="date" stroke="#8C8C8C" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#8C8C8C" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" name="Page Views" dataKey="views" stroke="#ef8819" fillOpacity={1} fill="url(#colorViews)" strokeWidth={2} />
                      <Area type="monotone" name="Unique Visitors" dataKey="visitors" stroke="#8C8C8C" fillOpacity={1} fill="url(#colorVisitors)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-[300px] w-full mt-4 flex items-center justify-center text-brand-gray text-sm">
                  No traffic data available for this date range.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Traffic Sources */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Traffic Sources</CardTitle>
            </CardHeader>
            <CardContent>
              {trafficSources.length > 0 ? (
                <>
                  <div className="h-[250px] w-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={trafficSources}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          {trafficSources.map((entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap justify-center gap-4 mt-4">
                    {trafficSources.map((source: any, i: number) => (
                      <div key={source.name} className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                        <span className="text-xs text-brand-gray">{source.name}</span>
                        <span className="text-xs text-brand-white ml-1 font-medium">{source.value}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="h-[250px] w-full flex items-center justify-center text-brand-gray text-sm">
                  No traffic sources available.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Pages */}
        <Card>
          <CardHeader>
            <CardTitle>Top Pages</CardTitle>
          </CardHeader>
          <CardContent>
            {topPages.length > 0 ? (
              <div className="space-y-4">
                {topPages.map((page: any, i: number) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm text-brand-white font-mono truncate max-w-[70%]">{page.path}</span>
                    <span className="text-sm text-brand-orange font-medium">{page.views} views</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-brand-gray text-sm text-center py-10">No page views recorded.</div>
            )}
          </CardContent>
        </Card>

        {/* Visitor Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Visitor Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-semibold text-brand-gray uppercase tracking-wider mb-4 flex items-center gap-2"><Map className="w-3 h-3"/> Top Countries</h4>
                  <div className="space-y-3">
                    {Object.entries(visitorBreakdown.countries || {})
                      .sort((a: any, b: any) => b[1] - a[1])
                      .slice(0, 3)
                      .map(([country, count]: any) => (
                        <div key={country} className="flex items-center justify-between">
                          <span className="text-sm text-brand-white">{country}</span>
                          <span className="text-sm text-brand-gray">{count}</span>
                        </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-brand-gray uppercase tracking-wider mb-4 flex items-center gap-2"><MonitorSmartphone className="w-3 h-3"/> Top Devices</h4>
                  <div className="space-y-3">
                    {Object.entries(visitorBreakdown.devices || {})
                      .sort((a: any, b: any) => b[1] - a[1])
                      .slice(0, 3)
                      .map(([device, count]: any) => (
                        <div key={device} className="flex items-center justify-between">
                          <span className="text-sm text-brand-white">{device}</span>
                          <span className="text-sm text-brand-gray">{count}</span>
                        </div>
                    ))}
                  </div>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>

      {/* Visitor List */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Visitors</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="border-b border-brand-gray/10 text-xs text-brand-gray uppercase tracking-wider">
                   <th className="py-3 px-4 font-medium">Visitor ID / First Seen</th>
                   <th className="py-3 px-4 font-medium">Source</th>
                   <th className="py-3 px-4 font-medium">Locale & Device</th>
                   <th className="py-3 px-4 font-medium text-center">Sessions</th>
                   <th className="py-3 px-4 font-medium">Lead Status</th>
                   <th className="py-3 px-4 font-medium text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-brand-gray/10">
                 {visitorList.map((visitor: any) => (
                   <tr key={visitor.id} className="hover:bg-brand-black-pure/50 transition-colors">
                     <td className="py-4 px-4">
                       <div className="font-mono text-xs text-brand-white">{visitor.id.slice(0, 8)}...</div>
                       <div className="text-xs text-brand-gray mt-1">{formatDateForDisplay(visitor.first_seen_at)}</div>
                     </td>
                     <td className="py-4 px-4">
                       <span className="inline-flex items-center px-2 py-1 rounded bg-brand-gray/10 text-brand-white text-xs">
                         {visitor.source}
                       </span>
                     </td>
                     <td className="py-4 px-4 text-xs text-brand-gray">
                       <div className="flex items-center gap-1"><Map className="w-3 h-3"/> {visitor.country}</div>
                       <div className="flex items-center gap-1 mt-1"><MonitorSmartphone className="w-3 h-3"/> {visitor.device}</div>
                     </td>
                     <td className="py-4 px-4 text-center">
                       <span className="text-brand-white font-medium">{visitor.sessionsCount}</span>
                     </td>
                     <td className="py-4 px-4">
                       {visitor.lead ? (
                         <span className="inline-flex items-center px-2 py-1 rounded bg-[#ef8819]/10 text-[#ef8819] text-xs font-medium uppercase">
                           Lead: {visitor.lead.status}
                         </span>
                       ) : (
                         <span className="text-xs text-brand-gray">-</span>
                       )}
                     </td>
                     <td className="py-4 px-4 text-right">
                       <button
                         onClick={() => setSelectedVisitorId(visitor.id)}
                         className="text-xs font-medium text-brand-orange hover:text-brand-orange/80 transition-colors"
                       >
                         View Journey
                       </button>
                     </td>
                   </tr>
                 ))}
                 {visitorList.length === 0 && (
                   <tr>
                     <td colSpan={6} className="py-8 text-center text-brand-gray text-sm">
                       No visitors found in this period.
                     </td>
                   </tr>
                 )}
               </tbody>
             </table>
           </div>
        </CardContent>
      </Card>

      <VisitorJourneyDrawer 
        visitorId={selectedVisitorId} 
        isOpen={!!selectedVisitorId} 
        onClose={() => setSelectedVisitorId(null)} 
      />
    </div>
  );
}
