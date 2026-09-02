"use client";

import React, { useState, useEffect } from "react";
import { Save, Loader2 } from "lucide-react";
import { Button, Input, Card } from "@/components/admin/ui";
import { AdminSection, updateSectionTranslation } from "@/app/admin/actions/content";
import { FieldRegistry } from "../content/FieldRegistry";

interface ContentEditorProps {
  section: AdminSection;
  pageSlug: string;
  onSaved: () => void;
  onCancel: () => void;
}

export function ContentEditor({ section, pageSlug, onSaved, onCancel }: ContentEditorProps) {
  const [activeLang, setActiveLang] = useState<"ar" | "en">("ar");
  const [isSaving, setIsSaving] = useState(false);

  // Initialize draft states for AR and EN so we don't lose them when switching tabs
  const getInitialContent = (locale: string) => {
    const translation = section.section_translations?.find(t => t.locale === locale);
    return translation ? translation.content : {};
  };

  const [arContent, setArContent] = useState<any>(getInitialContent("ar"));
  const [enContent, setEnContent] = useState<any>(getInitialContent("en"));

  // Reset when section changes
  useEffect(() => {
    setArContent(getInitialContent("ar"));
    setEnContent(getInitialContent("en"));
  }, [section]);

  const currentContent = activeLang === "ar" ? arContent : enContent;
  const setCurrentContent = activeLang === "ar" ? setArContent : setEnContent;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateSectionTranslation(section.id, activeLang, currentContent);
      // Wait, we should save both if both changed, but let's just save the active one for simplicity, 
      // or save both to be safe.
      await updateSectionTranslation(section.id, activeLang === "ar" ? "en" : "ar", activeLang === "ar" ? enContent : arContent);
      onSaved();
      alert("Saved successfully!");
    } catch (err: any) {
      alert("Failed to save: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="w-full animate-in fade-in zoom-in-95 duration-300 border-brand-orange/20">
      <div className="p-4 border-b border-brand-gray/10 flex items-center justify-between bg-brand-black-pure/30">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-brand-gray uppercase tracking-wider">{pageSlug}</span>
          <span className="text-brand-gray">/</span>
          <h3 className="font-semibold text-brand-white">{section.section_key} ({section.section_type})</h3>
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
      
      <div className="p-6 space-y-6" dir={activeLang === "ar" ? "rtl" : "ltr"}>
        <FieldRegistry 
          sectionType={section.section_type} 
          content={currentContent} 
          onChange={(newContent: any) => setCurrentContent(newContent)}
          locale={activeLang}
        />
        
        <div className="pt-4 border-t border-brand-gray/10 flex justify-end gap-2">
          <Button variant="ghost" onClick={onCancel}>Cancel</Button>
          <Button className="gap-2" onClick={handleSave} disabled={isSaving}>
            {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} 
            Save Changes
          </Button>
        </div>
      </div>
    </Card>
  );
}
