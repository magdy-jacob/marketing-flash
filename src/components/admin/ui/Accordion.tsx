"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AccordionItemProps {
  title: React.ReactNode;
  children: React.ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
  className?: string;
}

export function AccordionItem({ title, children, isOpen, onToggle, className }: AccordionItemProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  
  const isExpanded = isOpen !== undefined ? isOpen : internalOpen;

  const handleToggle = () => {
    if (onToggle) onToggle();
    else setInternalOpen(!internalOpen);
  };

  useEffect(() => {
    if (contentRef.current) {
      if (isExpanded) {
        gsap.to(contentRef.current, {
          height: "auto",
          opacity: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      } else {
        gsap.to(contentRef.current, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut"
        });
      }
    }
  }, [isExpanded]);

  return (
    <div className={cn("border border-brand-gray/10 rounded-lg overflow-hidden bg-brand-black-section mb-2", className)}>
      <button 
        onClick={handleToggle}
        className="w-full px-4 py-3 flex items-center justify-between bg-brand-black-pure/30 hover:bg-brand-black-pure/50 transition-colors focus:outline-none"
      >
        <div className="font-semibold text-brand-white text-sm">{title}</div>
        <ChevronDown className={cn("h-4 w-4 text-brand-gray transition-transform duration-300", isExpanded && "rotate-180")} />
      </button>
      <div 
        ref={contentRef} 
        className="h-0 overflow-hidden opacity-0"
      >
        <div className="p-4 border-t border-brand-gray/10">
          {children}
        </div>
      </div>
    </div>
  );
}
