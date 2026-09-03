"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { DataTable } from "@/components/admin/ui";

interface TopPagesTableProps {
  data: {
    path: string;
    views: number;
    trend?: string;
  }[];
}

export function TopPagesTable({ data }: TopPagesTableProps) {
  return (
    <DataTable
      className="border-0 rounded-none border-t border-brand-gray/10"
      data={data.map((p) => ({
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
  );
}
