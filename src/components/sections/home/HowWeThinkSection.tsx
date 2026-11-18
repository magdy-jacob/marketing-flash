"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { HomeContentData } from "@/data/types";

interface HowWeThinkSectionProps {
  content: HomeContentData["howWeThink"];
}

export const HowWeThinkSection = ({ content }: HowWeThinkSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 25%",
            scrub: 1,
          }
        });

        tl.fromTo(".process-heading", { opacity: 0, x: 100 }, { opacity: 1, x: 0 });
        tl.fromTo(".process-desc", { opacity: 0, x: 100 }, { opacity: 1, x: 0 }, "<");

        tl.fromTo(".process-number", { opacity: 0, x: -50 }, { opacity: 1, x: 0, stagger: 0.1 }, "<0.1");
        tl.fromTo(".process-marker", { opacity: 0 }, { opacity: 1, stagger: 0.1 }, "<");
        tl.fromTo(".process-title", { opacity: 0, x: 50 }, { opacity: 1, x: 0, stagger: 0.1 }, "<");
        tl.fromTo(".process-item-desc", { opacity: 0, x: 50 }, { opacity: 1, x: 0, stagger: 0.1 }, "<");
        tl.fromTo("#process-line", { opacity: 0 }, { opacity: 1 }, "<");
      });

      mm.add("(max-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 45%",
            scrub: 1,
          }
        });

        tl.fromTo(".process-heading", { opacity: 0, y: 25 }, { opacity: 1, y: 0 });
        tl.fromTo(".process-desc", { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, "<0.1");

        tl.fromTo(".process-number", { opacity: 0, y: 15 }, { opacity: 1, y: 0, stagger: 0.1 }, "<0.1");
        tl.fromTo(".process-marker", { opacity: 0 }, { opacity: 1, stagger: 0.1 }, "<");
        tl.fromTo(".process-title", { opacity: 0, y: 15 }, { opacity: 1, y: 0, stagger: 0.1 }, "<");
        tl.fromTo(".process-item-desc", { opacity: 0, y: 15 }, { opacity: 1, y: 0, stagger: 0.1 }, "<");
        tl.fromTo("#process-line", { opacity: 0 }, { opacity: 1 }, "<");
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} noContainer className="py-32 lg:py-48 bg-soft-gray overflow-hidden">
      <Container>
        <div className="relative w-full max-w-7xl mx-auto flex flex-col">
          
          {/* Section Heading Area */}
          <div className="w-full flex flex-col items-center text-center lg:items-start lg:text-start mb-24 lg:mb-48">
            <h2 className="process-heading text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-black tracking-tight mb-4 lg:mb-6">
              {content.title}
            </h2>
            <p className="process-desc text-base lg:text-lg text-brand-gray max-w-md">
              {content.subtitle}
            </p>
          </div>

          {/* The Four Stages Container */}
          <div className="relative">
            
            {/* Connecting Gradient Line (Desktop Only) */}
            <div className="hidden lg:block absolute top-[101px] right-[10%] w-[80%] h-[2px] bg-gradient-to-l from-brand-black/10 via-brand-orange/40 to-brand-orange z-0 transform origin-right rounded-full" id="process-line" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 lg:gap-4 xl:gap-8 relative z-10">
              {content.stages.map((stage, index) => (
                <div key={index} className="relative flex flex-col items-center lg:text-center pt-8">
                  
                  {/* Oversized Pale Number */}
                  <div className="absolute top-[-3rem] left-1/2 -translate-x-1/2 z-0">
                    <div className={`process-number text-[8rem] lg:text-[7rem] xl:text-[12rem] font-black text-brand-black leading-none select-none ${stage.num === "01" ? "-ml-2 lg:-ml-3 xl:-ml-6" : ""}`}>
                      {stage.num}
                    </div>
                  </div>

                  {/* Content (Title & Description) */}
                  <div className="relative z-10 flex flex-col items-center text-center mt-12 lg:mt-16 w-full">
                    
                    {/* Tiny Visual Marker */}
                    <div className={`process-marker relative z-20 w-3 h-3 rounded-full border-2 mb-6 bg-brand-white ${
                      stage.active ? "border-brand-orange shadow-[0_0_10px_rgba(255,77,0,0.5)]" : "border-brand-gray/30"
                    }`} />
                    
                    {/* Stage Title */}
                    <h3 className={`process-title text-2xl lg:text-3xl font-bold mb-3 ${
                      stage.active ? "text-brand-orange" : "text-brand-black"
                    }`}>
                      {stage.title}
                    </h3>
                    
                    {/* Stage Description */}
                    <p className="process-item-desc text-sm lg:text-base text-brand-gray leading-relaxed max-w-[240px]">
                      {stage.description}
                    </p>
                    
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
};
