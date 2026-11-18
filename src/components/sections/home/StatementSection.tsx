"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { HomeContentData } from "@/data/types";

interface StatementSectionProps {
  content: HomeContentData["statement"];
}

export const StatementSection = ({ content }: StatementSectionProps) => {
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
            end: "top 35%",
            scrub: 1,
          }
        });

        tl.fromTo(".statement-label",
          { opacity: 0, x: -50 },
          { opacity: 1, x: 0 }
        );

        tl.fromTo(".statement-line-white",
          { opacity: 0, x: 100 },
          { opacity: 1, x: 0 },
          "<"
        );

        tl.fromTo(".statement-line-orange",
          { opacity: 0, x: -100 },
          { opacity: 1, x: 0 },
          "<"
        );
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

        tl.fromTo(".statement-label",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0 }
        );

        tl.fromTo(".statement-line-white",
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0 },
          "<0.1"
        );

        tl.fromTo(".statement-line-orange",
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0 },
          "<0.1"
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section className="py-48 lg:py-80 bg-brand-black-section flex items-center justify-center overflow-hidden min-h-[30vh] lg:min-h-[50vh]">
      <Container>
        <div ref={sectionRef} className="flex flex-col items-center justify-center text-center max-w-6xl mx-auto w-full">
          
          <div className="statement-label text-sm lg:text-lg font-bold text-brand-orange mb-6 lg:mb-8">
            {content.label}
          </div>
          
          <h2 className="text-[1.2rem] sm:text-2xl md:text-4xl lg:text-[3.5rem] font-extrabold leading-[1.2] lg:leading-[1.1] tracking-tight flex flex-col items-center w-full">
            <span className="statement-line-white block text-brand-white mb-2 lg:mb-4">
              {content.lineWhite}
            </span>
            <span className="statement-line-orange block text-brand-orange">
              {content.lineOrange}
            </span>
          </h2>

        </div>
      </Container>
    </Section>
  );
};
