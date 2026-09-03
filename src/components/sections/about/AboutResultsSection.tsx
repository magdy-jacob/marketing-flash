"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { AboutContentData } from "@/data/types";

interface AboutResultsSectionProps {
  content: AboutContentData["results"];
}

export const AboutResultsSection = ({ content }: AboutResultsSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".results-heading",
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

      gsap.fromTo(".results-metric",
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.15, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".results-grid",
            start: "top 80%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} noContainer className="py-24 bg-soft-gray md:py-32 lg:py-48  overflow-hidden">
      <Container className="max-w-7xl mx-auto flex flex-col items-center text-center">
        
        <h2 className="results-heading text-3xl md:text-4xl lg:text-6xl font-black mb-16 lg:mb-32 tracking-tight text-brand-black">
          {content.heading}
        </h2>

        <div className="results-grid grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 lg:gap-16 w-full">
          {content.metrics.map((metric, idx) => (
            <div key={idx} className="results-metric flex flex-col items-center">
              <span className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-brand-orange mb-2 md:mb-4 tracking-tighter" dir="ltr">
                {metric.value}
              </span>
              <span className="text-lg md:text-xl lg:text-2xl font-bold text-brand-black/70">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

      </Container>
    </Section>
  );
};
