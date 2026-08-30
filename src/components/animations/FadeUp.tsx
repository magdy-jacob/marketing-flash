"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGsap } from "@/hooks/useGsap";

interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function FadeUp({ children, className, delay = 0, y = 40 }: FadeUpProps) {
  const el = useRef<HTMLDivElement>(null);
  const { ScrollTrigger, isMounted } = useGsap();

  useEffect(() => {
    if (!el.current || !isMounted) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      gsap.set(el.current, { opacity: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      el.current,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el.current,
          start: "top 85%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [isMounted, delay, y, ScrollTrigger]);

  return (
    <div ref={el} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
