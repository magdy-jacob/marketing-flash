import React from "react";
import { Card, CardContent } from "./Card";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
}

export function StatCard({ title, value, icon, trend, trendUp }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-brand-gray">{title}</h3>
          <div className="h-10 w-10 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange">
            {icon}
          </div>
        </div>
        <div>
          <div className="text-3xl font-bold text-brand-white font-bricolage">{value}</div>
          {trend && (
            <p className="mt-2 text-sm flex items-center gap-1">
              <span className={cn(
                "font-medium",
                trendUp ? "text-green-400" : "text-red-400"
              )}>
                {trend}
              </span>
              <span className="text-brand-gray">vs last month</span>
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
