"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function useGsap(
  callback?: (g: typeof gsap, st: typeof ScrollTrigger) => void | (() => void),
  deps: React.DependencyList = []
) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!callback) return;
    
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Slight delay to ensure DOM is ready and styles are applied
    const ctx = gsap.context(() => {
      callback(gsap, ScrollTrigger);
    });
    
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { isMounted, gsap, ScrollTrigger };
}
