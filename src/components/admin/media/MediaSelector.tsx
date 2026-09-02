"use client";

import React, { useState, useEffect } from "react";
import { X, Search, Image as ImageIcon, Video, FileText, Check, Loader2 } from "lucide-react";
import { Button, Input, Card } from "@/components/admin/ui";
import { createClient } from "@supabase/supabase-js";
import { MediaUploader } from "./MediaUploader";
import Image from "next/image";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface MediaSelectorProps {
  onSelect: (url: string) => void;
  onClose: () => void;
  bucket?: string;
  defaultTab?: "library" | "upload";
}

export function MediaSelector({ onSelect, onClose, bucket = "site-media", defaultTab = "library" }: MediaSelectorProps) {
  const [activeTab, setActiveTab] = useState<"library" | "upload">(defaultTab);
  const [media, setMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab === "library") {
      fetchMedia();
    }
  }, [activeTab]);

  const fetchMedia = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("media")
      .select("*")
      // Optionally filter by bucket via storage_path prefix if needed, or rely on file_type
      .order("created_at", { ascending: false });
    
    if (data) setMedia(data);
    setLoading(false);
  };

  const handleUploadSuccess = (newMedia: any) => {
    onSelect(newMedia.public_url);
    onClose();
  };

  const handleSelect = () => {
    if (selectedUrl) {
      onSelect(selectedUrl);
      onClose();
    }
  };

  const filteredMedia = media.filter(m => 
    m.file_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black-pure/80 backdrop-blur-sm">
      <Card className="w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border-brand-gray/20 shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-brand-gray/10 bg-brand-black">
          <h2 className="text-xl font-bold font-bricolage text-brand-white">Select Media</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 text-brand-gray hover:text-brand-white">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex border-b border-brand-gray/10 px-4 bg-brand-black-section">
          <button
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "library" ? "border-brand-orange text-brand-orange" : "border-transparent text-brand-gray hover:text-brand-white"
            }`}
            onClick={() => setActiveTab("library")}
          >
            Media Library
          </button>
          <button
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "upload" ? "border-brand-orange text-brand-orange" : "border-transparent text-brand-gray hover:text-brand-white"
            }`}
            onClick={() => setActiveTab("upload")}
          >
            Upload New
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-brand-black">
          {activeTab === "upload" ? (
            <div className="py-8 max-w-2xl mx-auto">
              <MediaUploader onSuccess={handleUploadSuccess} bucket={bucket} />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gray/50" />
                <Input 
                  placeholder="Search media..." 
                  className="pl-9 bg-brand-black-pure/50"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {loading ? (
                <div className="flex justify-center py-20">
                  <Loader2 className="h-8 w-8 text-brand-orange animate-spin" />
                </div>
              ) : filteredMedia.length === 0 ? (
                <div className="text-center py-12 text-brand-gray">No media found.</div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {filteredMedia.map((item) => (
                    <div 
                      key={item.id}
                      className={`relative aspect-square cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                        selectedUrl === item.public_url ? "border-brand-orange" : "border-brand-gray/10 hover:border-brand-gray/30"
                      }`}
                      onClick={() => setSelectedUrl(item.public_url)}
                    >
                      {item.file_type === "image" ? (
                        <Image src={item.public_url} alt={item.file_name} fill className="object-cover" unoptimized />
                      ) : item.file_type === "video" ? (
                        <div className="absolute inset-0 bg-brand-black-pure flex items-center justify-center">
                          <Video className="h-8 w-8 text-brand-orange/50" />
                        </div>
                      ) : (
                        <div className="absolute inset-0 bg-brand-black-pure flex items-center justify-center">
                          <FileText className="h-8 w-8 text-blue-400/50" />
                        </div>
                      )}
                      {selectedUrl === item.public_url && (
                        <div className="absolute top-2 right-2 h-6 w-6 bg-brand-orange rounded-full flex items-center justify-center text-brand-black shadow-lg">
                          <Check className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {activeTab === "library" && (
          <div className="p-4 border-t border-brand-gray/10 bg-brand-black-section flex justify-end gap-3">
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button onClick={handleSelect} disabled={!selectedUrl}>
              Select Media
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
