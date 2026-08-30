"use client";

import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export const ParallaxImage = ({
  children,
  className,
  speed = 15,
}: ParallaxImageProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGsap((gsap, ScrollTrigger) => {
    if (!containerRef.current || !innerRef.current) return;

    gsap.set(innerRef.current, { scale: 1.1, yPercent: -speed });

    gsap.to(innerRef.current, {
      yPercent: speed,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, [speed]);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden relative", className)}
    >
      <div ref={innerRef} className="w-full h-full relative">
        {children}
      </div>
    </div>
  );
};
