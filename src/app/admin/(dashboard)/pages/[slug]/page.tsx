"use client";

import React, { useState, useEffect } from "react";
import { Search, Globe, GripVertical, Save, Loader2 } from "lucide-react";
import { Button, Input, AccordionItem } from "@/components/admin/ui";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { getAdminPagesWithSections, updateSectionOrder, bulkUpdateSectionTranslations, AdminPage, AdminSection } from "@/app/admin/actions/content";
import { ContentEditor } from "@/components/admin/content/ContentEditor";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params);
  const [pages, setPages] = useState<AdminPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSection, setSelectedSection] = useState<{pageSlug: string, section: AdminSection} | null>(null);
  const [search, setSearch] = useState("");
  
  // Pending changes state mapping sectionId -> { ar, en }
  const [pendingChanges, setPendingChanges] = useState<Record<string, { ar: any, en: any }>>({});
  const [isSavingAll, setIsSavingAll] = useState(false);

  // Drag and drop state
  const [draggedSection, setDraggedSection] = useState<{pageId: string, sectionId: string} | null>(null);
  const [dragOverSection, setDragOverSection] = useState<{pageId: string, sectionId: string} | null>(null);
  const [isSavingOrder, setIsSavingOrder] = useState(false);

  const fetchPages = async () => {
    setLoading(true);
    try {
      const response = await getAdminPagesWithSections();
      if (response.success && response.data) {
        setPages(response.data);
        
        // Update selected section if it was open
        if (selectedSection) {
          const updatedPage = response.data.find((p: any) => p.slug === selectedSection.pageSlug);
          if (updatedPage) {
            const updatedSection = updatedPage.sections.find((s: any) => s.id === selectedSection.section.id);
            if (updatedSection) {
              setSelectedSection({ pageSlug: updatedPage.slug, section: updatedSection });
            }
          }
        }
      }
    } catch (err: any) {
      alert("Error loading pages: " + err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleSaveAll = async () => {
    setIsSavingAll(true);
    try {
      const updates: { sectionId: string, locale: "ar" | "en", content: any }[] = [];
      
      for (const [sectionId, changes] of Object.entries(pendingChanges)) {
        if (changes.ar) updates.push({ sectionId, locale: "ar", content: changes.ar });
        if (changes.en) updates.push({ sectionId, locale: "en", content: changes.en });
      }
      
      if (updates.length > 0) {
        const res = await bulkUpdateSectionTranslations(updates);
        if (res.success) {
          setPendingChanges({});
          alert("All changes saved successfully!");
          fetchPages();
        }
      } else {
        alert("No changes to save.");
      }
    } catch (err: any) {
      alert("Failed to save changes: " + err.message);
    } finally {
      setIsSavingAll(false);
    }
  };

  // Drag and Drop Handlers
  const handleDragStart = (e: React.DragEvent, pageId: string, sectionId: string) => {
    if (search) return; // Disable reordering while searching
    setDraggedSection({ pageId, sectionId });
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => {
      if (e.target instanceof HTMLElement) {
        e.target.classList.add('opacity-50');
      }
    }, 0);
  };
  
  const handleDragOver = (e: React.DragEvent, pageId: string, sectionId: string) => {
    e.preventDefault();
    if (search || draggedSection?.pageId !== pageId) return; // Prevent cross-page dragging
    setDragOverSection({ pageId, sectionId });
  };

  const handleDragEnd = (e: React.DragEvent) => {
    if (e.target instanceof HTMLElement) {
      e.target.classList.remove('opacity-50');
    }
    setDraggedSection(null);
    setDragOverSection(null);
  };

  const handleDrop = async (e: React.DragEvent, pageId: string, targetSectionId: string) => {
    e.preventDefault();
    if (search || !draggedSection || draggedSection.pageId !== pageId) {
      setDragOverSection(null);
      return;
    }

    const sourceId = draggedSection.sectionId;
    setDraggedSection(null);
    setDragOverSection(null);
    if (sourceId === targetSectionId) return;

    setIsSavingOrder(true);

    const pageIndex = pages.findIndex((p: any) => p.id === pageId);
    const page = pages[pageIndex];
    const sourceIndex = page.sections.findIndex((s: any) => s.id === sourceId);
    const targetIndex = page.sections.findIndex((s: any) => s.id === targetSectionId);
    
    const newSections = [...page.sections];
    const [movedItem] = newSections.splice(sourceIndex, 1);
    newSections.splice(targetIndex, 0, movedItem);

    // Update sort_order based on new array position
    const updatedSections = newSections.map((s, i) => ({ ...s, sort_order: i }));
    
    const newPages = [...pages];
    newPages[pageIndex] = { ...page, sections: updatedSections };
    setPages(newPages);

    try {
       const res = await updateSectionOrder(updatedSections.map(s => ({ id: s.id, sort_order: s.sort_order })));
       if (!res.success) throw new Error(res.error || "Unknown error");
    } catch (err: any) {
       alert("Failed to save order: " + err.message);
       fetchPages(); // Rollback on failure
    } finally {
       setIsSavingOrder(false);
    }
  };

  const filteredPages = pages.filter((p: any) => p.slug === slug).map((page: any) => {
    const s = search.toLowerCase();
    
    const filteredSections = page.sections.filter((sec: any) => {
       if (!s) return true;
       if (sec.key.toLowerCase().includes(s)) return true;
       
       // Deep search in translations
       const arStr = JSON.stringify(sec.section_translations?.find((t: any) => t.locale==='ar')?.content || "").toLowerCase();
       const enStr = JSON.stringify(sec.section_translations?.find((t: any) => t.locale==='en')?.content || "").toLowerCase();
       if (arStr.includes(s) || enStr.includes(s)) return true;
       
       return false;
    });
    
    return { ...page, sections: filteredSections };
  }).filter((page: any) => page.sections.length > 0);

  const pendingCount = Object.keys(pendingChanges).length;

  return (
    <div className="space-y-6 relative h-full pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2 capitalize">{slug} Page</h1>
          <p className="text-brand-gray">Manage {slug} page sections.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={fetchPages} variant="outline" size="sm" disabled={isSavingOrder || isSavingAll}>
            Refresh Data
          </Button>
          <Button 
            onClick={handleSaveAll} 
            size="sm" 
            disabled={pendingCount === 0 || isSavingAll}
            className="gap-2 bg-brand-orange hover:bg-brand-orange/90 text-white"
          >
            {isSavingAll ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save All Changes {pendingCount > 0 && `(${pendingCount})`}
          </Button>
        </div>
      </div>

      <div className="w-full">
        <div className="mb-6 space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gray/50" />
            <Input 
              placeholder="Search sections by name or content..." 
              className="pl-9 bg-brand-black-pure/50" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {search && (
            <p className="text-xs text-brand-orange">
              Search active. Clear search to reorder sections.
            </p>
          )}
        </div>
        
        <div className="space-y-8">
          {loading ? (
            <div className="p-8 text-center text-brand-gray">Loading content...</div>
          ) : filteredPages.length === 0 ? (
            <div className="p-12 text-center border border-brand-gray/10 rounded-xl bg-brand-black-pure/30">
              <Search className="w-8 h-8 text-brand-gray/30 mx-auto mb-3" />
              <p className="text-brand-white font-medium">No sections match your search.</p>
              <p className="text-brand-gray text-sm mt-1">Try a different term or clear the search.</p>
            </div>
          ) : filteredPages.map((page: any) => (
            <div key={page.id} className="space-y-3">
              <h2 className="text-lg font-bold text-brand-white capitalize flex items-center gap-2 border-b border-brand-gray/10 pb-2">
                <Globe className="w-4 h-4 text-brand-gray" />
                {page.slug} Page
              </h2>
              
              <div className="space-y-2">
                {page.sections.map((section: any) => {
                  const isOpen = selectedSection?.section.id === section.id;
                  const isDragOver = dragOverSection?.sectionId === section.id;
                  const hasPendingChanges = !!pendingChanges[section.id];
                  
                  return (
                    <div 
                      key={section.id}
                      draggable={!search}
                      onDragStart={(e) => handleDragStart(e, page.id, section.id)}
                      onDragOver={(e) => handleDragOver(e, page.id, section.id)}
                      onDragEnd={handleDragEnd}
                      onDrop={(e) => handleDrop(e, page.id, section.id)}
                      className={cn(
                        "transition-all",
                        isDragOver ? "border-t-2 border-t-brand-orange pt-2 -mt-2" : ""
                      )}
                    >
                      <AccordionItem 
                        title={
                          <div className="flex items-center justify-between w-full pr-4">
                            <div className="flex items-center gap-3">
                              <div 
                                className={cn(
                                  "p-1 rounded cursor-grab active:cursor-grabbing",
                                  search ? "opacity-30 cursor-not-allowed" : "hover:bg-brand-gray/10"
                                )}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <GripVertical className="h-4 w-4 text-brand-gray/50" />
                              </div>
                              <span className="text-sm font-semibold">{section.key}</span>
                              {hasPendingChanges && (
                                <span className="text-[10px] uppercase text-brand-orange px-2 py-0.5 rounded bg-brand-orange/10 border border-brand-orange/20">
                                  Unsaved
                                </span>
                              )}
                            </div>
                          </div>
                        }
                        isOpen={isOpen}
                        onToggle={() => {
                          if (isOpen) setSelectedSection(null);
                          else setSelectedSection({ pageSlug: page.slug, section });
                        }}
                        className={cn(
                          isOpen ? "border-brand-orange/30 bg-brand-black-pure/50" : "",
                          hasPendingChanges && !isOpen ? "border-brand-orange/50" : ""
                        )}
                      >
                        {isOpen && (
                          <div className="mt-2" onClick={(e) => e.stopPropagation()}>
                            <ContentEditor 
                              section={section} 
                              pageSlug={page.slug} 
                              pendingArContent={pendingChanges[section.id]?.ar}
                              pendingEnContent={pendingChanges[section.id]?.en}
                              onChange={(ar, en) => {
                                setPendingChanges(prev => ({
                                  ...prev,
                                  [section.id]: { ar, en }
                                }));
                              }}
                            />
                          </div>
                        )}
                      </AccordionItem>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Floating Save All Button at the bottom of the screen */}
      {pendingCount > 0 && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5">
          <Button 
            size="lg" 
            onClick={handleSaveAll} 
            disabled={isSavingAll}
            className="gap-2 bg-brand-orange hover:bg-brand-orange/90 text-white shadow-xl shadow-brand-orange/20 border border-white/10"
          >
            {isSavingAll ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            Save {pendingCount} Pending Changes
          </Button>
        </div>
      )}
    </div>
  );
}
