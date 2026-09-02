"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { useAdminProfile } from "./AdminAuthProvider";

export function AdminHeader() {
  const pathname = usePathname();
  const profile = useAdminProfile();
  
  // Create a simple breadcrumb from pathname
  const paths = pathname.split('/').filter(Boolean);
  const title = paths.length > 1 
    ? paths[paths.length - 1].charAt(0).toUpperCase() + paths[paths.length - 1].slice(1)
    : "Dashboard";

  const initials = profile?.full_name
    ? profile.full_name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : profile?.email.substring(0, 2).toUpperCase() || 'A';

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-brand-gray/10 bg-brand-black-section/80 px-6 backdrop-blur-md">
      <div className="flex flex-1 items-center gap-4">
        <h1 className="text-lg font-semibold text-brand-white font-bricolage">{title}</h1>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gray/50" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="h-9 w-64 rounded-full border border-brand-gray/20 bg-brand-black-pure/50 pl-10 pr-4 text-sm text-brand-white placeholder:text-brand-gray/50 focus:border-brand-orange focus:outline-none focus:ring-1 focus:ring-brand-orange"
          />
        </div>

      </div>
    </header>
  );
}
