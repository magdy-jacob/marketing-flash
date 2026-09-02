"use client";

import React, { useState } from "react";
import { X, Image as ImageIcon, Loader2 } from "lucide-react";
import { Button, Input, Card } from "@/components/admin/ui";
import { TeamMemberInput } from "@/app/admin/actions/team";
import { MediaSelector } from "@/components/admin/media/MediaSelector";
import Image from "next/image";

interface TeamMemberEditorProps {
  initialData?: any;
  onSave: (data: TeamMemberInput) => Promise<void>;
  onClose: () => void;
  maxSortOrder: number;
}

export function TeamMemberEditor({ initialData, onSave, onClose, maxSortOrder }: TeamMemberEditorProps) {
  const [activeTab, setActiveTab] = useState<"basic" | "ar" | "en">("basic");
  const [isSaving, setIsSaving] = useState(false);
  const [showMediaSelector, setShowMediaSelector] = useState(false);
  
  const [formData, setFormData] = useState<TeamMemberInput>({
    name: initialData?.name || "",
    image_url: initialData?.image_url || "",
    linkedin_url: initialData?.linkedin_url || "",
    is_active: initialData?.is_active ?? true,
    sort_order: initialData?.sort_order ?? (maxSortOrder + 1),
    ar: {
      role: initialData?.ar?.role || "",
      bio: initialData?.ar?.bio || "",
    },
    en: {
      role: initialData?.en?.role || "",
      bio: initialData?.en?.bio || "",
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave(formData);
      onClose();
    } catch (err: any) {
      alert(err.message || "Failed to save");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-brand-black-pure/80 backdrop-blur-sm">
        <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-brand-gray/20 shadow-2xl">
          <div className="flex items-center justify-between p-4 border-b border-brand-gray/10 bg-brand-black">
            <h2 className="text-xl font-bold font-bricolage text-brand-white">
              {initialData ? "Edit Team Member" : "Add Team Member"}
            </h2>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 text-brand-gray hover:text-brand-white">
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex border-b border-brand-gray/10 px-4 bg-brand-black-section">
            <button
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "basic" ? "border-brand-orange text-brand-orange" : "border-transparent text-brand-gray hover:text-brand-white"
              }`}
              onClick={() => setActiveTab("basic")}
            >
              Basic Info
            </button>
            <button
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "ar" ? "border-brand-orange text-brand-orange" : "border-transparent text-brand-gray hover:text-brand-white"
              }`}
              onClick={() => setActiveTab("ar")}
            >
              العربية (Arabic)
            </button>
            <button
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "en" ? "border-brand-orange text-brand-orange" : "border-transparent text-brand-gray hover:text-brand-white"
              }`}
              onClick={() => setActiveTab("en")}
            >
              English
            </button>
          </div>

          <form id="team-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 bg-brand-black space-y-6">
            {activeTab === "basic" && (
              <>
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-brand-gray">Profile Image</label>
                  <div className="flex items-center gap-4">
                    <div className="h-24 w-24 rounded-full bg-brand-black-pure border border-brand-gray/20 flex items-center justify-center overflow-hidden relative">
                      {formData.image_url ? (
                        <Image src={formData.image_url} alt="Profile" fill className="object-cover" unoptimized />
                      ) : (
                        <ImageIcon className="h-8 w-8 text-brand-gray/30" />
                      )}
                    </div>
                    <Button type="button" variant="outline" onClick={() => setShowMediaSelector(true)}>
                      Choose Image
                    </Button>
                    {formData.image_url && (
                      <Button type="button" variant="ghost" className="text-red-400" onClick={() => setFormData({...formData, image_url: ""})}>
                        Remove
                      </Button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-gray mb-1">Name <span className="text-red-500">*</span></label>
                  <Input 
                    required 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-gray mb-1">LinkedIn URL</label>
                  <Input 
                    type="url"
                    value={formData.linkedin_url}
                    onChange={e => setFormData({...formData, linkedin_url: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-gray mb-1">Sort Order</label>
                    <Input 
                      type="number"
                      required 
                      value={formData.sort_order}
                      onChange={e => setFormData({...formData, sort_order: parseInt(e.target.value) || 0})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-gray mb-1">Visibility</label>
                    <select
                      className="w-full bg-brand-black border border-brand-gray/20 rounded-md px-3 py-2 text-sm text-brand-white focus:outline-none focus:border-brand-orange"
                      value={formData.is_active ? "true" : "false"}
                      onChange={e => setFormData({...formData, is_active: e.target.value === "true"})}
                    >
                      <option value="true">Visible (Active)</option>
                      <option value="false">Hidden (Inactive)</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {activeTab === "ar" && (
              <div className="space-y-4" dir="rtl">
                <div>
                  <label className="block text-sm font-medium text-brand-gray mb-1">المسمى الوظيفي <span className="text-red-500">*</span></label>
                  <Input 
                    required 
                    value={formData.ar.role}
                    onChange={e => setFormData({...formData, ar: {...formData.ar, role: e.target.value}})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-gray mb-1">نبذة (اختياري)</label>
                  <textarea 
                    className="w-full bg-brand-black border border-brand-gray/20 rounded-md px-3 py-2 text-sm text-brand-white focus:outline-none focus:border-brand-orange min-h-[120px]"
                    value={formData.ar.bio}
                    onChange={e => setFormData({...formData, ar: {...formData.ar, bio: e.target.value}})}
                  />
                </div>
              </div>
            )}

            {activeTab === "en" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brand-gray mb-1">Role <span className="text-red-500">*</span></label>
                  <Input 
                    required 
                    value={formData.en.role}
                    onChange={e => setFormData({...formData, en: {...formData.en, role: e.target.value}})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-gray mb-1">Bio (Optional)</label>
                  <textarea 
                    className="w-full bg-brand-black border border-brand-gray/20 rounded-md px-3 py-2 text-sm text-brand-white focus:outline-none focus:border-brand-orange min-h-[120px]"
                    value={formData.en.bio}
                    onChange={e => setFormData({...formData, en: {...formData.en, bio: e.target.value}})}
                  />
                </div>
              </div>
            )}
          </form>

          <div className="p-4 border-t border-brand-gray/10 bg-brand-black-section flex justify-end gap-3">
            <Button variant="ghost" onClick={onClose} disabled={isSaving}>Cancel</Button>
            <Button type="submit" form="team-form" disabled={isSaving}>
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              {initialData ? "Update Member" : "Create Member"}
            </Button>
          </div>
        </Card>
      </div>

      {showMediaSelector && (
        <MediaSelector
          bucket="team-media"
          onClose={() => setShowMediaSelector(false)}
          onSelect={(url) => setFormData({...formData, image_url: url})}
        />
      )}
    </>
  );
}
