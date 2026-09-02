"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import { Button } from "@/components/admin/ui";
import { uploadMedia } from "@/app/admin/actions/media";

interface MediaUploaderProps {
  onSuccess?: (media: any) => void;
  bucket?: string;
}

export function MediaUploader({ onSuccess, bucket = "site-media" }: MediaUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files && files.length > 0) {
      await processUpload(files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await processUpload(files[0]);
    }
  };

  const processUpload = async (file: File) => {
    // Validate size (e.g. 50MB max)
    const MAX_SIZE = 50 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setError("File exceeds 50MB limit");
      return;
    }

    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("bucket", bucket);

    try {
      const result = await uploadMedia(formData);
      if (result.success) {
        if (fileInputRef.current) fileInputRef.current.value = "";
        onSuccess?.(result.data);
      } else {
        setError(result.error || "Upload failed");
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full">
      <div
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
          isDragging
            ? "border-brand-orange bg-brand-orange/5"
            : "border-brand-gray/20 hover:border-brand-gray/40 bg-brand-black-pure/50"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="h-12 w-12 rounded-full bg-brand-black flex items-center justify-center border border-brand-gray/10">
            {isUploading ? (
              <Loader2 className="h-5 w-5 text-brand-orange animate-spin" />
            ) : (
              <Upload className="h-5 w-5 text-brand-gray" />
            )}
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-brand-white mb-1">
              {isUploading ? "Uploading..." : "Click or drag file to this area to upload"}
            </h3>
            <p className="text-sm text-brand-gray/70">
              Supports JPG, PNG, WEBP, SVG, MP4 (Max 50MB)
            </p>
          </div>

          {!isUploading && (
            <Button
              variant="secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              Select File
            </Button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="image/*,video/mp4,video/webm"
            onChange={handleFileChange}
            disabled={isUploading}
          />
        </div>
      </div>
      
      {error && (
        <div className="mt-3 text-sm text-red-400 flex items-center gap-2 bg-red-400/10 p-3 rounded-lg">
          <X className="h-4 w-4" /> {error}
        </div>
      )}
    </div>
  );
}
