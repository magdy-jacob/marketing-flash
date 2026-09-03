"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { HomeContentData } from "@/data/types";

interface StatsSectionProps {
  content: HomeContentData["stats"];
}

export const StatsSection = ({ content }: StatsSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 40%",
          scrub: 1,
        }
      });

      // Reveal numbers upward
      tl.fromTo(".stat-metric", 
        { opacity: 0, y: 40 }, 
        { opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: "power2.out" }
      );

      // Fade in labels
      tl.fromTo(".stat-label", 
        { opacity: 0 }, 
        { opacity: 1, stagger: 0.1, duration: 1 }, 
        "<0.2"
      );

      // Fade in dividers
      tl.fromTo(".stat-divider", 
        { opacity: 0 }, 
        { opacity: 1, duration: 1 }, 
        "<0.2"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section className="py-24 lg:py-32 bg-brand-white overflow-hidden flex items-center">
      <Container>
        <div ref={sectionRef} className="w-full max-w-7xl mx-auto flex flex-col">
          
          <div className="grid grid-cols-2 lg:grid-cols-4 relative">
            
            {content.metrics.map((stat, index) => (
              <div key={index} className="relative flex flex-col items-center justify-center text-center py-8 lg:py-4">
                
                {/* Metric */}
                <div className="stat-metric text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem] font-black text-brand-black-section leading-none mb-3 lg:mb-4 tracking-tighter">
                  {stat.value}
                </div>
                
                {/* Label */}
                <div className="stat-label text-sm md:text-base lg:text-lg font-medium text-brand-gray">
                  {stat.label}
                </div>

                {/* Vertical Divider (Desktop) */}
                {index !== content.metrics.length - 1 && (
                  <div className="stat-divider hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-[1px] h-24 bg-soft-gray" />
                )}

                {/* Mobile Dividers (2x2 grid cross logic) */}
                {index === 0 && (
                  <div className="stat-divider lg:hidden absolute left-0 top-1/2 -translate-y-1/2 w-[1px] h-16 bg-soft-gray" />
                )}
                {index === 2 && (
                  <div className="stat-divider lg:hidden absolute left-0 top-1/2 -translate-y-1/2 w-[1px] h-16 bg-soft-gray" />
                )}
                {(index === 0 || index === 1) && (
                  <div className="stat-divider lg:hidden absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-soft-gray" />
                )}

              </div>
            ))}

          </div>

        </div>
      </Container>
    </Section>
  );
};
