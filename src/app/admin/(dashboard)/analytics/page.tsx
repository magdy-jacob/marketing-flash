import React from "react";
import { getAnalyticsDashboardData } from "@/app/admin/actions/analytics";
import { getDateRangePresets } from "@/lib/date-utils";
import { AnalyticsDashboardClient } from "./AnalyticsDashboardClient";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage({ searchParams }: { searchParams: { range?: string, customFrom?: string, customTo?: string } }) {
  const rangeParam = searchParams.range || "last_30_days";
  const { from, to } = getDateRangePresets(rangeParam, searchParams.customFrom, searchParams.customTo);
  
  const response = await getAnalyticsDashboardData({ from, to });

  return (
    <AnalyticsDashboardClient 
      initialData={response.success ? response.data : null} 
      error={response.error}
      dateRange={{from, to}} 
      currentRangeParam={rangeParam} 
    />
  );
}
