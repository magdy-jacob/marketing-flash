"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { AboutContentData } from "@/data/types";

interface AboutMemorySectionProps {
  content: AboutContentData["memory"];
}

export const AboutMemorySection = ({ content }: AboutMemorySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Headline lines reveal
      gsap.fromTo(".memory-headline",
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );

      // Highlight phrase reveal with delay
      gsap.fromTo(".memory-highlight",
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} className="py-32 md:py-48 lg:py-64 bg-brand-white overflow-hidden">
      <Container className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center">
        
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[1.2] lg:leading-[1.1] tracking-tight text-brand-black flex flex-col items-center">
          <span className="memory-headline block mb-2">{content.statementLine1}</span>
          <span className="memory-headline block mb-8 md:mb-12">{content.statementLine2}</span>
          <span className="memory-highlight text-brand-orange block">{content.highlight}</span>
        </h2>

      </Container>
    </Section>
  );
};
