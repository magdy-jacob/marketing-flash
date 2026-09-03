"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { AboutContentData } from "@/data/types";

interface AboutBeliefsDarkSectionProps {
  content: AboutContentData["beliefsDark"];
}

export const AboutBeliefsDarkSection = ({ content }: AboutBeliefsDarkSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".beliefs-dark-heading",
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

      gsap.fromTo(".beliefs-dark-statement",
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          stagger: 0.2, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} noContainer className="py-24 md:py-32 lg:py-48 bg-brand-black-section text-brand-white w-full overflow-hidden">
      <Container className="max-w-5xl mx-auto flex flex-col items-center text-center">
        
        <h2 className="beliefs-dark-heading text-4xl md:text-5xl lg:text-7xl font-black mb-16 lg:mb-24 tracking-tight text-brand-white">
          {content.heading}
        </h2>

        <div className="flex flex-col gap-8 md:gap-12 lg:gap-16 items-center w-full">
          {content.statements.map((statement, idx) => (
            <p key={idx} className="beliefs-dark-statement text-2xl md:text-3xl lg:text-5xl font-bold leading-tight max-w-4xl">
              <span className="text-brand-white/70 block mb-4 sm:mb-0 sm:inline-block pl-0 sm:pl-3">{statement.text}</span>
              <span className="text-brand-orange block sm:inline-block">{statement.highlight}</span>
            </p>
          ))}
        </div>

      </Container>
    </Section>
  );
};
