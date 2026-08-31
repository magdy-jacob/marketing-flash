"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { CreativeDirection, Locale } from "@/data/types";

interface CaseStudyCreativeDirectionsProps {
  content?: CreativeDirection[];
  lang: Locale;
}

export const CaseStudyCreativeDirections = ({ content, lang }: CaseStudyCreativeDirectionsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  
  useGsap((gsap) => {
    if (!sectionRef.current || !content || content.length === 0) return;
    
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });

      tl.fromTo(".cd-heading",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
      
      tl.fromTo(".cd-item",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power2.out" },
        "-=0.4"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, [content]);

  if (!content || content.length === 0) return null;

  return (
    <Section ref={sectionRef} className="py-24 lg:py-32 bg-brand-white">
      <Container>
        <div className="flex flex-col gap-16 lg:gap-24">
          
          <div className="cd-heading max-w-3xl">
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-black leading-tight">
              {lang === 'ar' ? 'من الفكرة... للاتجاه.' : 'From Idea... to Direction.'}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {content.map((item, idx) => (
              <div key={idx} className="cd-item flex flex-col items-start gap-4 p-2">
                <div className="h-[2px] w-12 bg-brand-orange mb-2"></div>
                <div className="flex flex-col gap-1 mb-2">
                  <span className="text-sm font-bold text-brand-orange-light">{item.number}</span>
                  <h3 className="text-2xl md:text-3xl font-black text-brand-black">
                    {item.title}
                  </h3>
                </div>
                <p className="text-lg md:text-xl font-medium text-brand-gray leading-relaxed max-w-md">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          
        </div>
      </Container>
    </Section>
  );
};
