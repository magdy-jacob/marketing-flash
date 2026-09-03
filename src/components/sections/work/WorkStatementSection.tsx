"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WorkContentData } from "@/data/types";

gsap.registerPlugin(ScrollTrigger);

interface WorkStatementSectionProps {
  content: WorkContentData["statement"];
}

export function WorkStatementSection({ content }: WorkStatementSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });

      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
      ).fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.8" // start slightly before the heading finishes
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="w-full bg-brand-black-pure text-brand-white py-32 lg:py-48"
    >
      <div 
        ref={containerRef}
        className="mx-auto max-w-[90%] md:max-w-4xl 2xl:max-w-5xl flex flex-col items-center text-center"
      >
        <h2 
          ref={headingRef}
          className="text-5xl md:text-7xl lg:text-[100px] font-bold leading-[1.1] mb-8 md:mb-12"
        >
          {content.heading}{" "}
          <span className="text-brand-orange">
            {content.highlight} 
          </span>
        </h2>
        
        <p 
          ref={descRef}
          className="text-brand-gray text-lg md:text-xl lg:text-2xl leading-relaxed max-w-3xl"
        >
          {content.description}
        </p>
      </div>
    </section>
  );
}
