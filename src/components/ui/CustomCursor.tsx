"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePathname } from "next/navigation";

type CursorMode = "default" | "link" | "button" | "project" | "drag" | "video";

export function CustomCursor() {
  const mainRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isOrangeBg, setIsOrangeBg] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (isFinePointer) {
      setIsVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!isVisible || !mainRef.current || !outerRef.current) return;

    document.body.classList.add("custom-cursor-active");
    
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const durMain = isReducedMotion ? 0 : 0.1;
    const durOuter = isReducedMotion ? 0 : 0.3;

    const xMain = gsap.quickTo(mainRef.current, "x", { duration: durMain, ease: "power3.out" });
    const yMain = gsap.quickTo(mainRef.current, "y", { duration: durMain, ease: "power3.out" });
    
    const xOuter = gsap.quickTo(outerRef.current, "x", { duration: durOuter, ease: "power3.out" });
    const yOuter = gsap.quickTo(outerRef.current, "y", { duration: durOuter, ease: "power3.out" });

    let hasMoved = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMoved) {
        gsap.set([mainRef.current, outerRef.current], { x: e.clientX, y: e.clientY, opacity: 1 });
        hasMoved = true;
      } else {
        xMain(e.clientX);
        yMain(e.clientY);
        xOuter(e.clientX);
        yOuter(e.clientY);
      }

      // Interaction detection
      const target = e.target as HTMLElement;
      const interactiveEl = target.closest('[data-cursor], a, button, [role="button"]');

      if (interactiveEl) {
        const customType = interactiveEl.getAttribute("data-cursor") as CursorMode | null;
        
        if (customType) {
          setMode(customType);
        } else if (interactiveEl.tagName.toLowerCase() === 'button' || interactiveEl.getAttribute('role') === 'button') {
          setMode("button");
        } else {
          setMode("link");
        }
      } else {
        setMode("default");
      }

      const orangeBg = target.closest('[data-cursor-bg="orange"], .bg-brand-orange');
      setIsOrangeBg(!!orangeBg);
    };

    const handleMouseLeave = () => {
      gsap.to([mainRef.current, outerRef.current], { opacity: 0, duration: isReducedMotion ? 0 : 0.3 });
    };

    const handleMouseEnter = () => {
      if (hasMoved) {
        gsap.to([mainRef.current, outerRef.current], { opacity: 1, duration: isReducedMotion ? 0 : 0.3 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    document.body.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [isVisible]);

  // Reset state on route change
  useEffect(() => {
    setMode("default");
  }, [pathname]);

  // Handle GSAP animations based on mode
  useEffect(() => {
    if (!mainRef.current || !outerRef.current) return;

    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tDur = isReducedMotion ? 0 : 0.3;
    const activeColor = isOrangeBg ? "#2e363b" : "#ef8819";

    if (mode === "default") {
      gsap.to(mainRef.current, { scale: 1, backgroundColor: activeColor, duration: tDur });
      gsap.to(outerRef.current, { scale: 1, opacity: 1, backgroundColor: "transparent", borderColor: activeColor, duration: tDur });
    } else {
      // For all interactive states (link, button, project), use standard ring
      gsap.to(mainRef.current, { scale: 0, duration: tDur });
      gsap.to(outerRef.current, { scale: 1.5, opacity: 1, backgroundColor: "transparent", borderColor: activeColor, duration: tDur });
    }
  }, [mode, isOrangeBg]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none z-[100]" aria-hidden="true">
      {/* Outer Halo */}
      <div 
        ref={outerRef}
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border-2 border-brand-orange opacity-0 will-change-transform z-[100] pointer-events-none flex items-center justify-center"
      />
      
      {/* Main Dot */}
      <div 
        ref={mainRef}
        className="fixed top-0 left-0 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-brand-orange will-change-transform z-[101] flex items-center justify-center pointer-events-none"
      />
    </div>
  );
}
