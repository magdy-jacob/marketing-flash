"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { HomeContent } from "@/data/types";

interface FinalStatementSectionProps {
  content: HomeContent["finalStatement"];
}

export const FinalStatementSection = ({ content }: FinalStatementSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "top 30%",
          scrub: 1,
        }
      });

      tl.fromTo(".fs-line-1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" })
        .fromTo(".fs-line-2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.7")
        .fromTo(".fs-line-3", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.7")
        .fromTo(".fs-line-4", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.7");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section className="py-32 lg:py-48 bg-[#F8F7F4] flex items-center justify-center overflow-hidden">
      <Container>
        <div ref={sectionRef} className="w-full flex flex-col items-center justify-center text-center">
          
          <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto space-y-1 lg:space-y-2">
            <h2 className="fs-line-1 text-[2.5rem] sm:text-[4rem] lg:text-[6rem] font-black text-brand-black leading-[1.1] tracking-tight">
              {content.line1}
            </h2>
            <h2 className="fs-line-2 text-[2.5rem] sm:text-[4rem] lg:text-[6rem] font-black text-[#8C8C8C] leading-[1.1] tracking-tight">
              {content.line2}
            </h2>
            <h2 className="fs-line-3 text-[2.5rem] sm:text-[4rem] lg:text-[6rem] font-black text-brand-black leading-[1.1] tracking-tight mt-4 lg:mt-8">
              {content.line3}
            </h2>
            <h2 className="fs-line-4 text-[2.5rem] sm:text-[4rem] lg:text-[6rem] font-black text-brand-orange leading-[1.1] tracking-tight">
              {content.line4}
            </h2>
          </div>

        </div>
      </Container>
    </Section>
  );
};
