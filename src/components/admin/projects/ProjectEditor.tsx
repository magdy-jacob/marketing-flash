"use client";

import React, { useState } from "react";
import { Loader2, Image as ImageIcon, Save, ArrowLeft, Plus, Trash } from "lucide-react";
import { Button, Input, Card } from "@/components/admin/ui";
import { ProjectInput } from "@/app/admin/actions/projects";
import { MediaSelector } from "@/components/admin/media/MediaSelector";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ProjectEditorProps {
  initialData?: any;
  onSave: (data: ProjectInput) => Promise<void>;
  maxSortOrder: number;
}

const TABS = [
  { id: "basic", label: "Basic Info & Details" },
  { id: "problem", label: "Problem & Discovery" },
  { id: "solution", label: "Solution & Directions" },
  { id: "design", label: "Design Gallery & Reels" },
  { id: "meta", label: "Meta Performance" },
  { id: "testimonial", label: "Testimonials" },
  { id: "publishing", label: "Publishing & SEO" }
];

export function ProjectEditor({ initialData, onSave, maxSortOrder }: ProjectEditorProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>(TABS[0].id);
  const [activeLocale, setActiveLocale] = useState<"en" | "ar">("en");
  const [isSaving, setIsSaving] = useState(false);
  const [showMediaSelector, setShowMediaSelector] = useState<{isOpen: boolean, field: string, index?: number}>({isOpen: false, field: ""});
  
  // Safe helper
  const getInitialContent = (locale: "ar" | "en") => initialData?.[locale]?.content || {};
  const initAR = getInitialContent("ar");
  const initEN = getInitialContent("en");

  const [formData, setFormData] = useState<any>({
    slug: initialData?.slug || "",
    client_name: initialData?.client_name || "",
    category: initialData?.category || "",
    project_year: initialData?.project_year || new Date().getFullYear(),
    status: initialData?.status || "draft",
    featured: initialData?.featured || false,
    sort_order: initialData?.sort_order ?? (maxSortOrder + 1),
    cover_image_url: initialData?.cover_image_url || "",
    ar: {
      title: initialData?.ar?.title || "",
      short_description: initialData?.ar?.short_description || "",
      description: initialData?.ar?.description || "",
      challenge: initialData?.ar?.challenge || "",
      solution: initialData?.ar?.solution || "",
      results: initialData?.ar?.results || "",
      content: initialData?.ar?.content || {},
    },
    en: {
      title: initialData?.en?.title || "",
      short_description: initialData?.en?.short_description || "",
      description: initialData?.en?.description || "",
      challenge: initialData?.en?.challenge || "",
      solution: initialData?.en?.solution || "",
      results: initialData?.en?.results || "",
      testimonial: initialData?.en?.testimonial || "",
      testimonial_author: initialData?.en?.testimonial_author || "",
      content: initialData?.en?.content || {},
    },
    
    // Shared structured arrays mapped directly for easy editing
    services: initEN.services || [],
    timeline: initEN.timeline || "",
    market: initEN.market || "",
    clientLogo: initEN.clientLogo || "",
    
    problem: {
      ar: { title: initAR.problem?.title || "", content: initAR.problem?.content || "" },
      en: { title: initEN.problem?.title || "", content: initEN.problem?.content || "" },
    },
    discovery: {
      ar: { title: initAR.discovery?.title || "", insights: initAR.discovery?.insights || [] },
      en: { title: initEN.discovery?.title || "", insights: initEN.discovery?.insights || [] },
    },
    solutionProcess: {
      ar: initAR.solutionProcess?.steps || [],
      en: initEN.solutionProcess?.steps || []
    },
    creativeDirections: {
      ar: initAR.creativeDirections || [],
      en: initEN.creativeDirections || []
    },
    designGallery: initEN.designGallery || [],
    reels: initEN.reels || [],
    metaPerformance: initEN.metaPerformance || { screenshots: [], metrics: [] }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // Build final JSON payloads for AR and EN
      const buildContent = (loc: "ar" | "en") => ({
        clientLogo: formData.clientLogo,
        services: formData.services,
        timeline: formData.timeline,
        market: formData.market,
        problem: formData.problem[loc],
        discovery: formData.discovery[loc],
        solutionProcess: { steps: formData.solutionProcess[loc] },
        creativeDirections: formData.creativeDirections[loc],
        designGallery: formData.designGallery,
        reels: formData.reels,
        metaPerformance: formData.metaPerformance,
      });

      const payload = {
        ...formData,
        ar: { ...formData.ar, content: buildContent("ar") },
        en: { ...formData.en, content: buildContent("en") }
      };

      await onSave(payload);
      router.push("/admin/projects");
    } catch (err: any) {
      alert(err.message || "Failed to save");
    } finally {
      setIsSaving(false);
    }
  };

  const handleMediaSelect = (url: string) => {
    const { field, index } = showMediaSelector;
    const newData = { ...formData };
    
    if (field === "cover_image_url") newData.cover_image_url = url;
    if (field === "clientLogo") newData.clientLogo = url;
    if (field === "designGallery" && index !== undefined) newData.designGallery[index].image = url;
    if (field === "reels" && index !== undefined) newData.reels[index].image = url;
    if (field === "metaScreenshots") newData.metaPerformance.screenshots.push(url);

    setFormData(newData);
    setShowMediaSelector({ isOpen: false, field: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/projects">
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2">
              {initialData ? "Edit Project" : "New Project"}
            </h1>
            <p className="text-brand-gray">{formData.client_name || "Enter project details below."}</p>
          </div>
        </div>
        <Button onClick={handleSubmit} disabled={isSaving} className="gap-2">
          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Project
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0">
          <Card className="p-2 overflow-hidden sticky top-6">
            <nav className="flex flex-col gap-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id ? "bg-brand-orange text-brand-white" : "text-brand-gray hover:text-brand-white hover:bg-brand-gray/10"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-brand-gray/20 px-4 pb-2">
              <label className="text-xs text-brand-gray/50 uppercase tracking-wider mb-2 block">Locale Editing</label>
              <div className="flex bg-brand-black-pure/50 rounded-md p-1 border border-brand-gray/20">
                <button
                  onClick={() => setActiveLocale("en")}
                  className={`flex-1 text-xs py-1.5 rounded-sm transition-colors ${activeLocale === "en" ? "bg-brand-gray/20 text-brand-white" : "text-brand-gray/50 hover:text-brand-white"}`}
                >
                  English
                </button>
                <button
                  onClick={() => setActiveLocale("ar")}
                  className={`flex-1 text-xs py-1.5 rounded-sm transition-colors ${activeLocale === "ar" ? "bg-brand-gray/20 text-brand-white" : "text-brand-gray/50 hover:text-brand-white"}`}
                >
                  Arabic
                </button>
              </div>
            </div>
          </Card>
        </div>

        <Card className="flex-1 p-6 min-h-[600px] overflow-hidden">
          <form id="project-form" className="p-6 bg-brand-black space-y-6" onSubmit={e => e.preventDefault()}>
          {activeTab === "basic" && (
            <div className="space-y-8">
              <h2 className="text-xl font-bold text-brand-white border-b border-brand-gray/20 pb-2">Basic Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-gray mb-1">Project Slug <span className="text-red-500">*</span></label>
                    <Input required value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "")})} placeholder="e.g. nova-health" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-gray mb-1">Client Name</label>
                    <Input value={formData.client_name} onChange={e => setFormData({...formData, client_name: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-brand-gray mb-1">Category</label>
                      <Input value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} placeholder="e.g. Branding" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brand-gray mb-1">Project Year</label>
                      <Input type="number" value={formData.project_year} onChange={e => setFormData({...formData, project_year: parseInt(e.target.value) || new Date().getFullYear()})} />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-brand-gray mb-2">Cover Image</label>
                  <div 
                    className="aspect-[4/3] rounded-xl border-2 border-dashed border-brand-gray/20 flex flex-col items-center justify-center bg-brand-black-pure/50 overflow-hidden relative group cursor-pointer hover:border-brand-orange/50 transition-colors"
                    onClick={() => setShowMediaSelector({ isOpen: true, field: "cover_image_url" })}
                  >
                    {formData.cover_image_url ? (
                      <>
                        <Image src={formData.cover_image_url} alt="Cover" fill className="object-cover" unoptimized />
                        <div className="absolute inset-0 bg-brand-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-brand-white font-medium">Change Image</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="h-10 w-10 text-brand-gray/30 mb-2" />
                        <span className="text-sm text-brand-gray">Click to select cover image</span>
                      </>
                    )}
                  </div>
                  <label className="block text-sm font-medium text-brand-gray mt-4 mb-2">Client Logo</label>
                  <div 
                    className="aspect-video w-48 rounded-xl border-2 border-dashed border-brand-gray/20 flex flex-col items-center justify-center bg-brand-black-pure/50 overflow-hidden relative group cursor-pointer hover:border-brand-orange/50 transition-colors"
                    onClick={() => setShowMediaSelector({ isOpen: true, field: "clientLogo" })}
                  >
                    {formData.clientLogo ? (
                      <>
                        <Image src={formData.clientLogo} alt="Logo" fill className="object-contain p-4" unoptimized />
                      </>
                    ) : (
                      <span className="text-sm text-brand-gray">Select Logo</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-brand-gray/20" dir={activeLocale === "ar" ? "rtl" : "ltr"}>
                <div>
                  <label className="block text-sm font-medium text-brand-gray mb-1">{activeLocale === "ar" ? "عنوان المشروع *" : "Project Title *"}</label>
                  <Input required value={formData[activeLocale].title} onChange={e => setFormData({...formData, [activeLocale]: {...formData[activeLocale], title: e.target.value}})} />
                  <label className="block text-sm font-medium text-brand-gray mt-4 mb-1">{activeLocale === "ar" ? "وصف قصير" : "Short Description"}</label>
                  <textarea className="w-full bg-brand-black-pure border border-brand-gray/20 rounded-md px-3 py-2 text-sm text-brand-white focus:outline-none focus:border-brand-orange min-h-[100px]" value={formData[activeLocale].short_description} onChange={e => setFormData({...formData, [activeLocale]: {...formData[activeLocale], short_description: e.target.value}})} />
                </div>
              </div>
            </div>
          )}

          {activeTab === "problem" && (
            <div className="space-y-8">
              <h2 className="text-xl font-bold text-brand-white border-b border-brand-gray/20 pb-2">Problem & Discovery</h2>
              
              <div className="space-y-6" dir={activeLocale === "ar" ? "rtl" : "ltr"}>
                <div className="p-4 bg-brand-black-pure rounded-lg border border-brand-gray/10">
                  <h3 className="font-semibold mb-4 text-brand-orange">The Problem</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-brand-gray mb-1">Problem Title</label>
                      <Input value={formData.problem[activeLocale].title} onChange={e => setFormData({...formData, problem: {...formData.problem, [activeLocale]: {...formData.problem[activeLocale], title: e.target.value}}})} />
                    </div>
                    <div>
                      <label className="block text-sm text-brand-gray mb-1">Problem Content</label>
                      <textarea className="w-full bg-brand-black-pure border border-brand-gray/20 rounded-md px-3 py-2 text-sm text-brand-white focus:outline-none focus:border-brand-orange min-h-[100px]" value={formData.problem[activeLocale].content} onChange={e => setFormData({...formData, problem: {...formData.problem, [activeLocale]: {...formData.problem[activeLocale], content: e.target.value}}})} />
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-brand-black-pure rounded-lg border border-brand-gray/10">
                  <h3 className="font-semibold mb-4 text-brand-orange">Discovery & Insights</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-brand-gray mb-1">Discovery Title</label>
                      <Input value={formData.discovery[activeLocale].title} onChange={e => setFormData({...formData, discovery: {...formData.discovery, [activeLocale]: {...formData.discovery[activeLocale], title: e.target.value}}})} />
                    </div>
                    <div>
                      <label className="block text-sm text-brand-gray mb-2 flex items-center justify-between">
                        <span>Metrics / Insights</span>
                        <Button type="button" size="sm" variant="outline" className="h-6 text-xs py-0" onClick={() => {
                          const newInsights = [...formData.discovery[activeLocale].insights, { value: "", label: "" }];
                          setFormData({...formData, discovery: {...formData.discovery, [activeLocale]: {...formData.discovery[activeLocale], insights: newInsights}}});
                        }}>+ Add Insight</Button>
                      </label>
                      <div className="space-y-2">
                        {formData.discovery[activeLocale].insights.map((insight: any, i: number) => (
                          <div key={i} className="flex gap-2 items-center">
                            <Input placeholder="Value (e.g. 65%)" className="w-32" value={insight.value} onChange={e => {
                              const newInsights = [...formData.discovery[activeLocale].insights];
                              newInsights[i].value = e.target.value;
                              setFormData({...formData, discovery: {...formData.discovery, [activeLocale]: {...formData.discovery[activeLocale], insights: newInsights}}});
                            }} />
                            <Input placeholder="Label (e.g. Increase in Sales)" className="flex-1" value={insight.label} onChange={e => {
                              const newInsights = [...formData.discovery[activeLocale].insights];
                              newInsights[i].label = e.target.value;
                              setFormData({...formData, discovery: {...formData.discovery, [activeLocale]: {...formData.discovery[activeLocale], insights: newInsights}}});
                            }} />
                            <Button type="button" variant="ghost" size="icon" className="text-red-400 hover:text-red-300" onClick={() => {
                              const newInsights = formData.discovery[activeLocale].insights.filter((_:any, index:number) => index !== i);
                              setFormData({...formData, discovery: {...formData.discovery, [activeLocale]: {...formData.discovery[activeLocale], insights: newInsights}}});
                            }}><Trash className="w-4 h-4" /></Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab !== "basic" && activeTab !== "problem" && (
             <div className="space-y-6">
                <div className="bg-brand-orange/10 border border-brand-orange/20 rounded-lg p-4 mb-4">
                  <p className="text-sm text-brand-orange">
                    <strong>Note:</strong> Structured fields for {activeTab} are partially managed here in this demo.
                  </p>
                </div>
             </div>
          )}

        </form>
        </Card>
      </div>

      {showMediaSelector.isOpen && (
        <MediaSelector
          bucket="project-media"
          onClose={() => setShowMediaSelector({ isOpen: false, field: "" })}
          onSelect={handleMediaSelect}
        />
      )}
    </div>
  );
}
