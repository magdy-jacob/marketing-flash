"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { ContactContentData } from "@/data/types";
import { useGsap } from "@/hooks/useGsap";

interface ClosingMessageSectionProps {
  content: ContactContentData["closingMessage"];
}

export const ClosingMessageSection = ({ content }: ClosingMessageSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        }
      });

      tl.fromTo(".closing-line1",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );
      
      tl.fromTo(".closing-line2",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} className="py-29 lg:py-42 bg-soft-gray w-full" noContainer>
      <Container>
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
          
          <h2 className="text-[20px] sm:text-[30px] md:text-[42px] lg:text-[50px] font-black text-brand-black tracking-tight leading-[1.2]">
            <span className="closing-line1 block opacity-0">{content.line1}</span>
            <span className="closing-line2 block opacity-0 mt-2 lg:mt-4">
              {content.line2.split(content.highlight).map((part, index, arr) => (
                <span key={index}>
                  {part}
                  {index < arr.length - 1 && (
                    <span className="text-brand-orange">{content.highlight}</span>
                  )}
                </span>
              ))}
            </span>
          </h2>

        </div>
      </Container>
    </Section>
  );
};
