"use client";

import React, { useState, useEffect } from "react";
import { AdminSection } from "@/app/admin/actions/content";
import { FieldRegistry } from "../content/FieldRegistry";

interface ContentEditorProps {
  section: AdminSection;
  pageSlug: string;
  // Expose the current edited data so the parent can manage global save
  onChange: (arContent: any, enContent: any) => void;
  // Receive the pending content from the parent (so if the user toggles away and back, it remembers)
  pendingArContent?: any;
  pendingEnContent?: any;
}

export function ContentEditor({ section, pageSlug, onChange, pendingArContent, pendingEnContent }: ContentEditorProps) {
  const [activeLang, setActiveLang] = useState<"ar" | "en">("ar");

  const getInitialContent = (locale: string) => {
    const translation = section.section_translations?.find(t => t.locale === locale);
    return translation ? translation.content : {};
  };

  // State local to the editor, seeded by pending content (if any) or initial DB content
  const [arContent, setArContent] = useState<any>(pendingArContent || getInitialContent("ar"));
  const [enContent, setEnContent] = useState<any>(pendingEnContent || getInitialContent("en"));

  // Reset when section completely changes
  useEffect(() => {
    setArContent(pendingArContent || getInitialContent("ar"));
    setEnContent(pendingEnContent || getInitialContent("en"));
  }, [section.id]); // only on ID change

  // Push changes to parent whenever local state changes
  useEffect(() => {
    onChange(arContent, enContent);
  }, [arContent, enContent]);

  const currentContent = activeLang === "ar" ? arContent : enContent;
  const setCurrentContent = activeLang === "ar" ? setArContent : setEnContent;

  return (
    <div className="w-full animate-in fade-in zoom-in-95 duration-300 border border-brand-orange/20 rounded-xl overflow-hidden mt-4">
      <div className="p-4 border-b border-brand-gray/10 flex items-center justify-between bg-brand-black-pure/80">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-brand-gray uppercase tracking-wider">{pageSlug}</span>
          <span className="text-brand-gray">/</span>
          <h3 className="font-semibold text-brand-white">{section.key}</h3>
        </div>
        <div className="flex bg-brand-black-pure rounded-lg p-1 border border-brand-gray/20">
          <button 
            onClick={() => setActiveLang("ar")}
            className={`px-4 py-1 rounded-md text-sm font-medium transition-colors ${activeLang === "ar" ? "bg-brand-white/10 text-brand-white" : "text-brand-gray hover:text-brand-white"}`}
          >
            العربية
          </button>
          <button 
            onClick={() => setActiveLang("en")}
            className={`px-4 py-1 rounded-md text-sm font-medium transition-colors ${activeLang === "en" ? "bg-brand-white/10 text-brand-white" : "text-brand-gray hover:text-brand-white"}`}
          >
            English
          </button>
        </div>
      </div>
      
      <div className="p-6 space-y-6 bg-brand-black-section" dir={activeLang === "ar" ? "rtl" : "ltr"}>
        <FieldRegistry 
          sectionType={"raw_json"} 
          content={currentContent} 
          onChange={(newContent: any) => setCurrentContent(newContent)}
          locale={activeLang}
        />
      </div>
    </div>
  );
}
