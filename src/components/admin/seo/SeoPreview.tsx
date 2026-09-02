"use client";

import React, { useState } from "react";
import { Globe, Search, Smartphone } from "lucide-react";
import { Badge } from "@/components/admin/ui";

interface SeoPreviewProps {
  seoTitle: string;
  seoDescription: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  fallbackUrl?: string;
}

export function SeoPreview({ 
  seoTitle, 
  seoDescription, 
  canonicalUrl, 
  ogTitle, 
  ogDescription, 
  ogImage,
  fallbackUrl = "https://marketing-flash.com"
}: SeoPreviewProps) {
  const [view, setView] = useState<"search" | "social">("search");

  const displayUrl = canonicalUrl || fallbackUrl;
  const displayTitle = seoTitle || "Marketing Flash | Default Title";
  const displayDesc = seoDescription || "Marketing Flash provides the best digital marketing services...";

  const displayOgTitle = ogTitle || displayTitle;
  const displayOgDesc = ogDescription || displayDesc;
  const displayOgImage = ogImage || "/images/og-default.jpg";

  return (
    <div className="rounded-xl border border-brand-gray/20 bg-brand-black-pure overflow-hidden">
      <div className="flex items-center gap-4 border-b border-brand-gray/20 p-2 bg-brand-black-section">
        <button
          type="button"
          onClick={() => setView("search")}
          className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
            view === "search" ? "bg-brand-orange text-white" : "text-brand-gray hover:text-white"
          }`}
        >
          <Search className="w-4 h-4" /> Google Search
        </button>
        <button
          type="button"
          onClick={() => setView("social")}
          className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
            view === "social" ? "bg-brand-orange text-white" : "text-brand-gray hover:text-white"
          }`}
        >
          <Globe className="w-4 h-4" /> Social Preview
        </button>
      </div>

      <div className="p-6">
        {view === "search" ? (
          <div className="max-w-2xl bg-white p-6 rounded-lg shadow-sm font-sans" dir="ltr">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                <Globe className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <div className="text-[14px] text-[#202124]">{displayUrl}</div>
              </div>
            </div>
            <h3 className="text-[20px] text-[#1a0dab] mb-1 hover:underline cursor-pointer font-medium leading-tight truncate">
              {displayTitle}
            </h3>
            <p className="text-[14px] text-[#4d5156] leading-snug line-clamp-2">
              {displayDesc}
            </p>
          </div>
        ) : (
          <div className="max-w-md mx-auto rounded-xl border border-brand-gray/20 overflow-hidden bg-[#1a1f26] font-sans" dir="ltr">
            <div className="aspect-[1.91/1] w-full bg-brand-black-section relative border-b border-brand-gray/20">
              {displayOgImage ? (
                <img 
                  src={displayOgImage} 
                  alt="OG Image Preview" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-brand-gray flex-col gap-2">
                  <Globe className="w-8 h-8 opacity-50" />
                  <span className="text-sm">No Image Provided</span>
                </div>
              )}
            </div>
            <div className="p-4 bg-[#1a1f26]">
              <div className="text-[12px] text-brand-gray/80 uppercase tracking-wide mb-1 truncate">
                {new URL(displayUrl.startsWith('http') ? displayUrl : `https://${displayUrl}`).hostname}
              </div>
              <h4 className="text-[16px] font-semibold text-brand-white leading-snug mb-1 truncate">
                {displayOgTitle}
              </h4>
              <p className="text-[14px] text-brand-gray line-clamp-1">
                {displayOgDesc}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
