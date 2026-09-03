"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  FolderKanban, 
  Users, 
  FileText, 
  Mail, 
  BarChart3, 
  Image as ImageIcon, 
  Palette, 
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import gsap from "gsap";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const NAVIGATION = [
  { group: "OVERVIEW", items: [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard }
  ]},
  { group: "PAGES", items: [
    { name: "Home", href: "/admin/pages/home", icon: FileText },
    { name: "About", href: "/admin/pages/about", icon: FileText },
    { name: "Work", href: "/admin/pages/work", icon: FileText },
    { name: "Contact", href: "/admin/pages/contact", icon: FileText }
  ]},
  { group: "CONTENT", items: [
    { name: "Projects", href: "/admin/projects", icon: FolderKanban },
    { name: "Team", href: "/admin/team", icon: Users }
  ]},
  { group: "BUSINESS", items: [
    { name: "Leads", href: "/admin/leads", icon: Mail }
  ]},
  { group: "INSIGHTS", items: [
    { name: "Analytics", href: "/admin/analytics", icon: BarChart3 }
  ]},
  { group: "ASSETS", items: [
    { name: "Media", href: "/admin/media", icon: ImageIcon }
  ]},
  { group: "SYSTEM", items: [
    { name: "Brand", href: "/admin/brand", icon: Palette },
    { name: "Settings", href: "/admin/settings", icon: Settings }
  ]},
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sidebarRef.current) {
      gsap.to(sidebarRef.current, {
        width: isCollapsed ? 80 : 260,
        duration: 0.3,
        ease: "power2.inOut"
      });
    }
  }, [isCollapsed]);

  return (
    <aside 
      ref={sidebarRef}
      className="fixed left-0 top-0 z-40 h-screen border-r border-brand-gray/10 bg-brand-black flex flex-col overflow-hidden"
      style={{ width: 260 }}
    >
      <div className="flex h-16 items-center justify-between px-6 border-b border-brand-gray/10">
        <Link href="/admin" className={cn("text-xl font-black font-bricolage text-brand-white transition-opacity", isCollapsed ? "opacity-0 hidden" : "opacity-100")}>
          MF<span className="text-brand-orange">.</span>
        </Link>
        {isCollapsed && (
          <Link href="/admin" className="mx-auto text-xl font-black font-bricolage text-brand-white">
            MF<span className="text-brand-orange">.</span>
          </Link>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-6 hide-scrollbar">
        <nav className="space-y-8 px-4">
          {NAVIGATION.map((group, i) => (
            <div key={i}>
              {!isCollapsed && (
                <h4 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-brand-gray/50">
                  {group.group}
                </h4>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "group flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive 
                          ? "bg-brand-orange/10 text-brand-orange" 
                          : "text-brand-gray hover:bg-brand-white/5 hover:text-brand-white",
                        isCollapsed ? "justify-center" : ""
                      )}
                      title={isCollapsed ? item.name : undefined}
                    >
                      <item.icon className={cn("h-5 w-5 flex-shrink-0", isActive ? "text-brand-orange" : "text-brand-gray group-hover:text-brand-white", isCollapsed ? "" : "mr-3")} />
                      {!isCollapsed && <span>{item.name}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-brand-gray/10 p-4 space-y-2">
        <button
          onClick={async () => {
            const { createClient } = await import("@/lib/supabase/client");
            const supabase = createClient();
            await supabase.auth.signOut();
            window.location.href = "/admin/login";
          }}
          className={cn(
            "flex w-full items-center rounded-lg p-2 text-brand-gray hover:bg-brand-red/10 hover:text-brand-red transition-colors",
            isCollapsed ? "justify-center" : ""
          )}
        >
          {isCollapsed ? <LogOut className="h-5 w-5 text-brand-red" /> : (
            <>
              <LogOut className="h-5 w-5 mr-3 text-brand-red" />
              <span className="text-sm font-medium">Log out</span>
            </>
          )}
        </button>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={cn(
            "flex w-full items-center rounded-lg p-2 text-brand-gray hover:bg-brand-white/5 hover:text-brand-white transition-colors",
            isCollapsed ? "justify-center" : ""
          )}
        >
          {isCollapsed ? <ChevronRight className="h-5 w-5" /> : (
            <>
              <ChevronLeft className="h-5 w-5 mr-3" />
              <span className="text-sm font-medium">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
