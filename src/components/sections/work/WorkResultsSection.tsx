"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WorkContentData } from "@/data/types";

gsap.registerPlugin(ScrollTrigger);

interface WorkResultsSectionProps {
  content: WorkContentData["results"];
}

export function WorkResultsSection({ content }: WorkResultsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
          },
        }
      );

      // Metrics animation
      if (metricsRef.current) {
        const metrics = metricsRef.current.children;
        gsap.fromTo(
          metrics,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: metricsRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-brand-white py-24 lg:py-40">
      <div className="mx-auto max-w-[90%] 2xl:max-w-7xl flex flex-col items-center">
        {/* Heading */}
        <h2 
          ref={headingRef}
          className="text-4xl md:text-5xl lg:text-7xl font-bold text-brand-black mb-16 lg:mb-24 text-center"
        >
          {content.heading}
        </h2>

        {/* Metrics Grid */}
        <div 
          ref={metricsRef}
          className="w-full flex flex-col md:flex-row justify-between items-center md:items-start gap-16 md:gap-8"
        >
          {content.metrics.map((metric, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center w-full md:w-1/3"
            >
              <div 
                className={`text-6xl md:text-7xl lg:text-[100px] xl:text-[120px] font-bold leading-none mb-4 md:mb-6 ${
                  metric.highlighted ? "text-brand-orange" : "text-brand-black"
                }`}
                style={{
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {metric.value}
              </div>
              <p className="text-brand-gray text-[17px] md:text-[18px] lg:text-[20px] font-medium max-w-[200px] mx-auto">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
