"use client";

import React, { useState, useEffect } from "react";
import { Search, Save, Loader2, GripVertical, FileText, ChevronRight } from "lucide-react";
import { Button, Input } from "@/components/admin/ui";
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

  const currentPage = pages.find((p: any) => p.slug === slug);
  const sections = currentPage?.sections || [];

  const filteredSections = sections.filter((sec: any) => {
      const s = search.toLowerCase();
      if (!s) return true;
      if (sec.key.toLowerCase().includes(s)) return true;
      
      const arStr = JSON.stringify(sec.section_translations?.find((t: any) => t.locale==='ar')?.content || "").toLowerCase();
      const enStr = JSON.stringify(sec.section_translations?.find((t: any) => t.locale==='en')?.content || "").toLowerCase();
      if (arStr.includes(s) || enStr.includes(s)) return true;
      
      return false;
  });

  const pendingCount = Object.keys(pendingChanges).length;

  return (
    <div className="flex flex-col h-[calc(100vh-100px)]">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h1 className="text-3xl font-black font-bricolage text-brand-white mb-1 capitalize">{slug} Page</h1>
          <p className="text-brand-gray text-sm">Select a section to edit its content.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={fetchPages} variant="outline" size="sm" disabled={isSavingOrder || isSavingAll}>
            Refresh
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

      {/* Split Screen Workspace */}
      <div className="flex flex-1 gap-6 overflow-hidden min-h-0">
        
        {/* Left Panel: Navigator */}
        <div className="w-80 flex flex-col border border-brand-gray/10 rounded-xl bg-brand-black-pure/30 overflow-hidden shrink-0">
          <div className="p-4 border-b border-brand-gray/10 bg-brand-black-pure/50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gray/50" />
              <Input 
                placeholder="Search sections..." 
                className="pl-9 h-9 text-sm bg-brand-black-section" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            {search && (
              <p className="text-[10px] text-brand-orange mt-2 uppercase tracking-wider">
                Search active. Clear to reorder.
              </p>
            )}
          </div>
          
          <div className="flex-1 overflow-y-auto p-3 space-y-2 hide-scrollbar">
            {loading ? (
              <div className="p-4 text-center text-brand-gray/50 text-sm">Loading sections...</div>
            ) : filteredSections.length === 0 ? (
              <div className="p-6 text-center">
                <FileText className="w-8 h-8 text-brand-gray/20 mx-auto mb-2" />
                <p className="text-brand-white/50 text-sm">No sections found.</p>
              </div>
            ) : (
              filteredSections.map((section: any) => {
                const isSelected = selectedSection?.section.id === section.id;
                const isDragOver = dragOverSection?.sectionId === section.id;
                const hasPendingChanges = !!pendingChanges[section.id];
                
                return (
                  <div 
                    key={section.id}
                    draggable={!search}
                    onDragStart={(e) => handleDragStart(e, currentPage!.id, section.id)}
                    onDragOver={(e) => handleDragOver(e, currentPage!.id, section.id)}
                    onDragEnd={handleDragEnd}
                    onDrop={(e) => handleDrop(e, currentPage!.id, section.id)}
                    className={cn(
                      "transition-all cursor-pointer group",
                      isDragOver ? "border-t-2 border-t-brand-orange pt-2 -mt-2" : ""
                    )}
                    onClick={() => setSelectedSection({ pageSlug: currentPage!.slug, section })}
                  >
                    <div className={cn(
                      "flex items-center justify-between p-3 rounded-lg border transition-all duration-200",
                      isSelected 
                        ? "bg-brand-orange/10 border-brand-orange/50 shadow-[inset_0_0_20px_rgba(255,107,0,0.05)]" 
                        : "bg-brand-black-section border-brand-gray/10 hover:border-brand-gray/30 hover:bg-brand-black-pure/50"
                    )}>
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div 
                          className={cn(
                            "p-1 rounded opacity-30 group-hover:opacity-100 transition-opacity",
                            search ? "hidden" : "cursor-grab active:cursor-grabbing hover:bg-brand-gray/10"
                          )}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <GripVertical className="h-4 w-4 text-brand-gray/50" />
                        </div>
                        <div className="flex flex-col truncate">
                          <span className={cn(
                            "text-sm font-bold capitalize truncate",
                            isSelected ? "text-brand-orange" : "text-brand-white"
                          )}>
                            {section.key.replace(/([A-Z])/g, ' $1')}
                          </span>
                          {hasPendingChanges && (
                            <span className="text-[10px] text-brand-orange mt-0.5">Unsaved changes</span>
                          )}
                        </div>
                      </div>
                      <ChevronRight className={cn(
                        "w-4 h-4 transition-transform",
                        isSelected ? "text-brand-orange translate-x-1" : "text-brand-gray/30"
                      )} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
        
        {/* Right Panel: Editor Area */}
        <div className="flex-1 rounded-xl overflow-hidden min-w-0">
          {selectedSection ? (
            <div className="h-full overflow-y-auto hide-scrollbar">
               <ContentEditor 
                  section={selectedSection.section} 
                  pageSlug={selectedSection.pageSlug} 
                  pendingArContent={pendingChanges[selectedSection.section.id]?.ar}
                  pendingEnContent={pendingChanges[selectedSection.section.id]?.en}
                  onChange={(ar, en) => {
                    setPendingChanges(prev => ({
                      ...prev,
                      [selectedSection.section.id]: { ar, en }
                    }));
                  }}
                />
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center border border-dashed border-brand-gray/20 rounded-xl bg-brand-black-pure/10">
              <FileText className="w-12 h-12 text-brand-gray/20 mb-4" />
              <h3 className="text-lg font-bold text-brand-white/70">No Section Selected</h3>
              <p className="text-sm text-brand-gray mt-2">Select a section from the list to start editing.</p>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
