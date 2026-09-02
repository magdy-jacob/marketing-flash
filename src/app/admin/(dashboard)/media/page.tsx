"use client";

import React, { useState, useEffect } from "react";
import { Upload, Search, Filter, Image as ImageIcon, FileText, Video, Trash, Download, Eye, Loader2 } from "lucide-react";
import { Button, Input, Card } from "@/components/admin/ui";
import { MediaUploader } from "@/components/admin/media/MediaUploader";
import { createClient } from "@supabase/supabase-js";
import { deleteMedia } from "@/app/admin/actions/media";
import Image from "next/image";

// Since this is a client component and we want live updates, 
// we will fetch media using the client-side Supabase client.
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function MediaPage() {
  const [media, setMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUploader, setShowUploader] = useState(false);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("media")
      .select("*")
      .order("created_at", { ascending: false });
    
    if (data) setMedia(data);
    setLoading(false);
  };

  const handleUploadSuccess = () => {
    setShowUploader(false);
    fetchMedia();
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this media file?")) return;
    
    setDeletingId(id);
    try {
      const result = await deleteMedia(id, "site-media");
      if (result.success) {
        setMedia(media.filter(m => m.id !== id));
      } else {
        alert(result.error);
      }
    } catch (error: any) {
      alert(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  const filteredMedia = media.filter(m => 
    m.file_name.toLowerCase().includes(search.toLowerCase())
  );

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2">Media Library</h1>
          <p className="text-brand-gray">Manage your website assets and files.</p>
        </div>
        <Button className="gap-2" onClick={() => setShowUploader(!showUploader)}>
          <Upload className="h-4 w-4" /> {showUploader ? "Close Uploader" : "Upload Files"}
        </Button>
      </div>

      {showUploader && (
        <Card className="p-6 bg-brand-black-pure/50 border-brand-gray/10">
          <MediaUploader onSuccess={handleUploadSuccess} />
        </Card>
      )}

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gray/50" />
          <Input 
            placeholder="Search media..." 
            className="pl-9 bg-brand-black-pure/50"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="gap-2 flex-1 sm:flex-none">
            <Filter className="h-4 w-4" /> Type
          </Button>
          <Button variant="outline" className="gap-2 flex-1 sm:flex-none">
            <Filter className="h-4 w-4" /> Date
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 text-brand-orange animate-spin" />
        </div>
      ) : filteredMedia.length === 0 ? (
        <div className="text-center py-20 bg-brand-black-pure/20 border border-brand-gray/10 rounded-xl">
          <p className="text-brand-gray">No media files found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredMedia.map((item) => (
            <Card key={item.id} className="group relative overflow-hidden bg-brand-black-pure border-brand-gray/10 hover:border-brand-orange/50 transition-colors">
              <div className="aspect-square bg-brand-black flex items-center justify-center p-0 relative overflow-hidden">
                {item.file_type === "image" ? (
                  <Image 
                    src={item.public_url} 
                    alt={item.file_name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : item.file_type === "video" ? (
                  <div className="absolute inset-0 bg-brand-gray/10 flex items-center justify-center">
                    <Video className="h-12 w-12 text-brand-orange/50" />
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-brand-gray/10 flex items-center justify-center">
                    <FileText className="h-12 w-12 text-blue-400/50" />
                  </div>
                )}
                
                {/* Hover Actions */}
                <div className="absolute inset-0 bg-brand-black-pure/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-sm">
                  <a href={item.public_url} target="_blank" rel="noreferrer">
                    <Button variant="secondary" size="icon" className="h-8 w-8 rounded-full">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </a>
                  <Button 
                    variant="danger" 
                    size="icon" 
                    className="h-8 w-8 rounded-full"
                    onClick={() => handleDelete(item.id)}
                    disabled={deletingId === item.id}
                  >
                    {deletingId === item.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
              <div className="p-3 border-t border-brand-gray/10">
                <p className="text-sm font-medium text-brand-white truncate" title={item.file_name}>{item.file_name}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-brand-gray">{formatSize(item.file_size)}</p>
                  <p className="text-xs text-brand-gray/50">{formatDate(item.created_at)}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
