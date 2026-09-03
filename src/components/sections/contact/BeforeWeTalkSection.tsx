"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { ContactContentData } from "@/data/types";

interface BeforeWeTalkSectionProps {
  content: ContactContentData["beforeWeTalk"];
}

export const BeforeWeTalkSection = ({ content }: BeforeWeTalkSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  
  useGsap((gsap) => {
    if (!sectionRef.current) return;
    
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play reverse play reverse",
        }
      });

      tl.fromTo(
        ".bwt-headline",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        0
      );

      tl.fromTo(
        ".bwt-desc",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" },
        0.3
      );

      tl.fromTo(
        ".bwt-line",
        { width: "0%" },
        { width: "100%", duration: 1.5, ease: "power2.inOut" },
        0.5
      );

      tl.fromTo(
        ".bwt-step",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.2, ease: "back.out(1.5)" },
        0.8
      );
      
    }, sectionRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} className="py-24 lg:py-40 w-full bg-soft-gray" noContainer>
      <Container>
        <div className="max-w-4xl mx-auto  flex flex-col  gap-16 lg:gap-24">
          
          {/* Header */}
          <div className="flex flex-col items-center justify-center gap-8 lg:gap-12">
            <h2 className="bwt-headline flex flex-col text-center text-[2.5rem] sm:text-[3.5rem] md:text-[3.5rem] lg:text-[5.5rem] font-black leading-[1.1] tracking-tight text-brand-black">
              <span>{content.titleLine1}</span>
              <span className="text-brand-orange">{content.titleLine2}</span>
            </h2>
            
            <div className="flex flex-col gap-4 text-center text-[.8rem] md:text-[1rem] lg:text-xl text-gray-600 font-medium max-w-2xl">
              <p className="bwt-desc">{content.descriptionLine1}</p>
            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
};
