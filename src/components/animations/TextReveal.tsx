"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGsap } from "@/hooks/useGsap";

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function TextReveal({ children, className, delay = 0 }: TextRevealProps) {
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
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay,
        ease: "power4.out",
        scrollTrigger: {
          trigger: el.current,
          start: "top 90%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [isMounted, delay, ScrollTrigger]);

  return (
    <div className="overflow-hidden">
      <div ref={el} className={className} style={{ opacity: 0, transform: "translateY(50px)" }}>
        {children}
      </div>
    </div>
  );
}
