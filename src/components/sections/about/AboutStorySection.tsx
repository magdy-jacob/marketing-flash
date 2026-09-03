"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { AboutContentData } from "@/data/types";

interface AboutStorySectionProps {
  content: AboutContentData["story"];
}

export const AboutStorySection = ({ content }: AboutStorySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Headline lines reveal
      gsap.fromTo(".story-headline-line",
        { opacity: 0, y: 30, rotationX: -20 },
        { 
          opacity: 1, 
          y: 0, 
          rotationX: 0, 
          duration: 1.2, 
          stagger: 0.2, 
          ease: "power3.out",
          transformOrigin: "bottom center",
          scrollTrigger: {
            trigger: headlineRef.current,
            start: "top 80%",
          }
        }
      );

      // Supporting lines reveal and shift
      gsap.fromTo(".story-text-line",
        { opacity: 0, x: -20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 1, 
          stagger: 0.15, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: textGroupRef.current,
            start: "top 80%",
          }
        }
      );

      // Final transition phrase and line
      const transitionTl = gsap.timeline({
        scrollTrigger: {
          trigger: transitionRef.current,
          start: "top 85%",
        }
      });

      transitionTl.fromTo(".story-transition-text",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      )
      .fromTo(".story-transition-line",
        { scaleY: 0 },
        { scaleY: 1, duration: 1.5, ease: "power2.inOut", transformOrigin: "top center" },
        "-=0.5"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section 
      ref={sectionRef} 
      className="relative min-h-screen bg-soft-gray py-32 lg:py-48 flex flex-col justify-center"
      noContainer
    >
      <Container className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">

        {/* Main Headline */}
        <h2 ref={headlineRef} className="flex flex-col gap-2 lg:gap-4 mb-10 lg:mb-10">
          <span className="story-headline-line text-4xl md:text-5xl lg:text-7xl font-black text-brand-black leading-tight tracking-tight">
            {content.headlineLine1}
          </span>
          <span className="story-headline-line text-3xl md:text-4xl lg:text-6xl font-bold text-brand-gray/80 leading-tight tracking-tight mt-2">
            {content.headlineLine2}
          </span>
        </h2>

        {/* Supporting Story Lines */}
        <p ref={textGroupRef} className="mb-12 lg:mb-18 max-w-2xl text-center text-base lg:text-lg text-brand-gray font-medium leading-relaxed">
          {content.storyLines.map((line, idx) => (
            <span 
              key={idx} 
              className="story-text-line inline-block mx-1"
            >
              {line}
            </span>
          ))}
        </p>

        {/* Transition Element */}
        <div ref={transitionRef} className="relative flex flex-col items-center justify-center w-full mt-10">
          <span className="story-transition-text text-3xl md:text-4xl lg:text-5xl font-black text-brand-orange mb-8 relative z-10 bg-soft-gray px-6">
            {content.transitionPhrase}
          </span>
          
          {/* Vertical Transition Line pointing down */}
          <div className="story-transition-line absolute top-full left-1/2 -translate-x-1/2 w-[2px] h-32 lg:h-48 bg-brand-orange/30 -mt-4 z-0"></div>
        </div>

      </Container>
    </Section>
  );
};
