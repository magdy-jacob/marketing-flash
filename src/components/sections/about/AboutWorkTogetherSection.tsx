"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { AboutContentData } from "@/data/types";

interface AboutWorkTogetherSectionProps {
  content: AboutContentData["workTogether"];
}

export const AboutWorkTogetherSection = ({ content }: AboutWorkTogetherSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".work-together-heading",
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

      gsap.fromTo(".work-together-item",
        { opacity: 0, scale: 0.9 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 0.6, 
          stagger: 0.1, 
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: ".work-together-sequence",
            start: "top 80%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} noContainer className="py-24 md:py-32 lg:py-48 bg-brand-white overflow-hidden">
      <Container className="max-w-6xl mx-auto flex flex-col items-center text-center">
        
        <h2 className="work-together-heading text-3xl md:text-5xl lg:text-6xl font-black mb-16 lg:mb-24 tracking-tight text-brand-black">
          {content.heading}
        </h2>

        <div className="work-together-sequence flex flex-wrap justify-center items-center gap-y-6 md:gap-y-10 w-full" dir="ltr">
          
          {/* Mobile Line 1: Items 0, 1 */}
          <div className="contents max-[425px]:flex max-[425px]:w-full max-[425px]:justify-center max-[425px]:items-center">
            {content.items.slice(0, 2).map((item, idx) => (
              <div key={idx} className="flex items-center">
                <span className={`work-together-item px-3 sm:px-4 md:px-6 py-2 md:py-3 rounded-full border-2 border-brand-black/10 text-[14px] sm:text-lg md:text-2xl lg:text-3xl font-black ${item === 'GROWTH' ? 'text-brand-orange border-brand-orange/30 bg-brand-orange/5' : 'text-brand-black'}`}>
                  {item}
                </span>
                <span className="work-together-item text-brand-orange text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mx-1.5 sm:mx-2 md:mx-4">+</span>
              </div>
            ))}
          </div>

          {/* Mobile Line 2: Items 2, 3 */}
          <div className="contents max-[425px]:flex max-[425px]:w-full max-[425px]:justify-center max-[425px]:items-center max-[425px]:mt-4">
            {content.items.slice(2, 4).map((item, idx) => (
              <div key={idx + 2} className="flex items-center">
                <span className={`work-together-item px-3 sm:px-4 md:px-6 py-2 md:py-3 rounded-full border-2 border-brand-black/10 text-[14px] sm:text-lg md:text-2xl lg:text-3xl font-black ${item === 'GROWTH' ? 'text-brand-orange border-brand-orange/30 bg-brand-orange/5' : 'text-brand-black'}`}>
                  {item}
                </span>
                <span className="work-together-item text-brand-orange text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mx-1.5 sm:mx-2 md:mx-4">+</span>
              </div>
            ))}
          </div>

          {/* Mobile Line 3: Item 4 and Final Result */}
          <div className="contents max-[425px]:flex max-[425px]:w-full max-[425px]:justify-center max-[425px]:items-center max-[425px]:mt-4">
            <div className="flex items-center">
              <span className={`work-together-item px-3 sm:px-4 md:px-6 py-2 md:py-3 rounded-full border-2 border-brand-black/10 text-[14px] sm:text-lg md:text-2xl lg:text-3xl font-black ${content.items[4] === 'GROWTH' ? 'text-brand-orange border-brand-orange/30 bg-brand-orange/5' : 'text-brand-black'}`}>
                {content.items[4]}
              </span>
            </div>
            
            <div className="contents max-[425px]:flex max-[425px]:items-center max-[425px]:justify-center">
              <span className="work-together-item text-brand-orange text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mx-2 sm:mx-4 md:mx-2 lg:mx-4">{content.equals}</span>
              <span className="work-together-item px-4 sm:px-6 py-2 sm:py-3 md:py-4 rounded-full bg-brand-orange text-brand-white text-[15px] sm:text-2xl md:text-3xl lg:text-4xl font-black shadow-xl shadow-brand-orange/20">
                {content.finalResult}
              </span>
            </div>
          </div>

        </div>

      </Container>
    </Section>
  );
};
