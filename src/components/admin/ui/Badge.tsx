import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "danger" | "outline";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none",
        {
          "bg-brand-gray/20 text-brand-white": variant === "default",
          "bg-green-500/20 text-green-400": variant === "success",
          "bg-brand-orange/20 text-brand-orange-light": variant === "warning",
          "bg-red-500/20 text-red-400": variant === "danger",
          "border border-brand-gray/30 text-brand-gray": variant === "outline",
        },
        className
      )}
      {...props}
    />
  );
}
