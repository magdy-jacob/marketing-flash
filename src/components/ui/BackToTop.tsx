"use client";

import React, { useEffect, useState, useRef } from "react";
import { ArrowUp } from "lucide-react";
import { useParams } from "next/navigation";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const progressCircleRef = useRef<SVGCircleElement>(null);
  const params = useParams();
  
  const isArabic = params?.lang === "ar";
  const ariaLabel = isArabic ? "العودة إلى أعلى الصفحة" : "Back to top";

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const threshold = 500;
          
          if (scrollY >= threshold && !isVisible) {
            setIsVisible(true);
          } else if (scrollY < threshold && isVisible) {
            setIsVisible(false);
          }

          if (progressCircleRef.current) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollFraction = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
            const circumference = 2 * Math.PI * 24;
            const offset = circumference - (scrollFraction * circumference);
            progressCircleRef.current.style.strokeDashoffset = `${offset}`;
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Trigger once on mount
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isVisible]);

  const scrollToTop = () => {
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: isReducedMotion ? "auto" : "smooth"
    });
  };

  return (
    <div 
      className={`
        fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}
      `}
    >
      <button
        type="button"
        aria-label={ariaLabel}
        onClick={scrollToTop}
        data-cursor="button"
        className="
          group relative flex items-center justify-center
          w-12 h-12 md:w-14 md:h-14
          rounded-full bg-brand-orange text-brand-black
          focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-black/20
          hover:scale-105 hover:bg-brand-orange-light
          transition-all duration-300 ease-out
          motion-safe:animate-float-subtle
        "
      >
        {/* Progress Ring */}
        <svg 
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" 
          viewBox="0 0 56 56"
        >
          <circle
            ref={progressCircleRef}
            cx="28"
            cy="28"
            r="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="transition-[stroke-dashoffset] duration-75 ease-linear opacity-40"
            style={{
              strokeDasharray: 2 * Math.PI * 24,
              strokeDashoffset: 2 * Math.PI * 24,
            }}
          />
        </svg>
        
        {/* Arrow Icon */}
        <ArrowUp 
          className="w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:-translate-y-0.5 relative z-10" 
          strokeWidth={2.5}
        />
      </button>
    </div>
  );
}
