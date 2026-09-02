"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface ChartDataPoint {
  date: string;
  visitors: number;
  views: number;
}

export function OverviewChart({ data }: { data: ChartDataPoint[] }) {
  return (
    <div className="h-[300px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2e363b" vertical={false} />
          <XAxis
            dataKey="date"
            stroke="#8C8C8C"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            dy={10}
          />
          <YAxis
            stroke="#8C8C8C"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            dx={-10}
          />
          <Tooltip
            contentStyle={{ backgroundColor: "#1a1f26", borderColor: "#2e363b", borderRadius: "8px" }}
            itemStyle={{ color: "#ef8819" }}
          />
          <Line
            type="monotone"
            dataKey="visitors"
            stroke="#ef8819"
            strokeWidth={3}
            dot={{ fill: "#0a0a0a", stroke: "#ef8819", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: "#ef8819" }}
            name="Visitors"
          />
          <Line
            type="monotone"
            dataKey="views"
            stroke="#6b7280"
            strokeWidth={2}
            dot={false}
            name="Page Views"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
