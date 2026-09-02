"use client";

import React, { useRef, useEffect } from "react";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";
import gsap from "gsap";

export function AdminLayoutWrapper({ children }: { children: React.ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple entry fade
    if (contentRef.current) {
      gsap.fromTo(contentRef.current, 
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
      );
    }
  }, []);

  return (
    <div className="flex min-h-screen bg-brand-black-section">
      <AdminSidebar />
      <div className="flex-1 flex flex-col pl-[260px] transition-[padding] duration-300" id="admin-main-wrapper">
        <AdminHeader />
        <main ref={contentRef} className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
