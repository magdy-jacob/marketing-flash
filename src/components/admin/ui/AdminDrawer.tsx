"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  breadcrumbs?: string[];
}

export function AdminDrawer({ isOpen, onClose, title, subtitle, children, breadcrumbs }: DrawerProps) {
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div 
        className="relative w-full max-w-2xl h-full bg-brand-black border-l border-brand-gray/10 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-brand-gray/10 bg-brand-black-pure/50 flex flex-col gap-2">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <div className="flex items-center gap-2 text-xs text-brand-gray/60 font-medium mb-1">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <span>{crumb}</span>
                  {idx < breadcrumbs.length - 1 && <span>/</span>}
                </React.Fragment>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-brand-white capitalize">{title}</h2>
              {subtitle && <p className="text-sm text-brand-gray mt-1">{subtitle}</p>}
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-lg text-brand-gray hover:bg-brand-gray/10 hover:text-brand-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-brand-black-section hide-scrollbar">
          {children}
        </div>
        
        {/* Optional Footer area for actions could go here, but for auto-save forms we might not need it */}
      </div>
    </div>
  );
}
