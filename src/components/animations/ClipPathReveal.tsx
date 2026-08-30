"use client";

import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";
import { cn } from "@/lib/utils";

interface ClipPathRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
}

export const ClipPathReveal = ({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 1.2,
}: ClipPathRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsap((gsap, ScrollTrigger) => {
    if (!containerRef.current) return;

    let startClip = "inset(100% 0 0 0)";
    if (direction === "down") startClip = "inset(0 0 100% 0)";
    if (direction === "left") startClip = "inset(0 0 0 100%)";
    if (direction === "right") startClip = "inset(0 100% 0 0)";

    gsap.fromTo(
      containerRef.current,
      {
        clipPath: startClip,
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration,
        delay,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        },
      }
    );
  }, [direction, delay, duration]);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden", className)}
      style={{ clipPath: "inset(100% 0 0 0)" }}
    >
      {children}
    </div>
  );
};
