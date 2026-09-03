"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { AboutContentData } from "@/data/types";

interface AboutJourneySectionProps {
  content: AboutContentData["journey"];
}

export const AboutJourneySection = ({ content }: AboutJourneySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      
      // Header animation
      gsap.fromTo(".journey-header-text",
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          stagger: 0.1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );

      // Scroll line progress animation
      gsap.to(".journey-progress-line", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 50%",
          end: "bottom 70%",
          scrub: true,
        }
      });

      // Individual milestone animations
      const milestones = gsap.utils.toArray<HTMLElement>(".journey-item");
      
      milestones.forEach((item) => {
        const num = item.querySelector(".journey-num");
        const title = item.querySelector(".journey-title");
        const desc = item.querySelector(".journey-desc");
        const visual = item.querySelector(".journey-visual");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        });

        // Activate number
        tl.to(num, {
          color: "var(--color-brand-orange)",
          opacity: 1,
          scale: 1.1,
          duration: 0.5,
          ease: "back.out(2)"
        }, 0);

        // Reveal text
        tl.fromTo([title, desc],
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" },
          0.1
        );

        // Reveal visual
        if (visual) {
          tl.fromTo(visual,
            { opacity: 0, scale: 0.8, rotation: -5 },
            { opacity: 1, scale: 1, rotation: 0, duration: 1, ease: "power3.out" },
            0.2
          );
        }
      });

      // Final transition phrase
      gsap.fromTo(".journey-transition-text",
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".journey-transition-text",
            start: "top 85%",
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Helper to render abstract visuals for specific milestones
  const renderVisual = (index: number) => {
    switch(index) {
      case 0: // 01
        return (
          <div className="w-16 h-16 border border-brand-orange flex items-center justify-center rotate-12 relative">
            <div className="w-6 h-6 bg-brand-orange rounded-full absolute -right-3 -top-3" />
          </div>
        );
      case 2: // 03
        return (
          <div className="w-32 h-24 bg-brand-black/5 border border-brand-black/10 relative -rotate-3 flex flex-col justify-between p-2">
            <div className="w-full h-12 bg-brand-black/10" />
            <div className="w-1/2 h-2 bg-brand-black/20" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-brand-orange" />
          </div>
        );
      case 3: // 04
        return (
          <div className="w-24 h-32 border-2 border-brand-orange/30 relative flex items-center justify-center">
            <div className="w-16 h-24 border border-brand-orange rotate-6" />
          </div>
        );
      case 4: // 05
        return (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-brand-orange" />
            <div className="w-8 h-[2px] bg-brand-orange/30" />
            <div className="w-4 h-4 rounded-full border-2 border-brand-orange" />
            <div className="w-8 h-[2px] bg-brand-orange/30" />
            <div className="w-4 h-4 rounded-full bg-brand-brand-black/20" />
          </div>
        );
      case 6: // 07
        return (
          <div className="w-40 h-40 bg-brand-black/5 relative rotate-3 overflow-hidden">
             <div className="absolute inset-x-0 bottom-0 h-1/3 bg-brand-orange/20" />
             <div className="absolute top-4 left-4 w-12 h-12 bg-brand-orange" />
          </div>
        );
      case 7: // 08
        return (
          <div className="w-12 h-12 rounded-full bg-brand-orange animate-pulse" />
        );
      default:
        return null;
    }
  };

  return (
    <Section ref={sectionRef} className="relative py-24 lg:py-48 bg-brand-white overflow-hidden">
      <Container>
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-24 lg:mb-40">
          <h2 className="journey-header-text text-5xl md:text-6xl lg:text-7xl font-black text-brand-black mb-4 tracking-tight">
            {content.title}
          </h2>
          <p className="journey-header-text text-xl lg:text-2xl text-brand-orange font-bold">
            {content.subtitle}
          </p>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative w-full max-w-5xl mx-auto">
          
          {/* Central Line Base */}
          <div className="absolute top-0 bottom-0 left-6 lg:left-1/2 w-[1px] bg-brand-orange/20 lg:-translate-x-1/2 z-0" />
          
          {/* Central Line Active Progress */}
          <div className="journey-progress-line absolute top-0 bottom-0 left-6 lg:left-1/2 w-[1px] bg-brand-orange lg:-translate-x-1/2 z-10 origin-top" style={{ transform: "scaleY(0)" }} />

          {/* Milestones */}
          <div className="flex flex-col gap-24 lg:gap-32">
            {content.milestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              const visualContent = renderVisual(idx);
              
              return (
                <div key={idx} className="journey-item relative z-20 flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-0">
                  
                  {/* Content Block */}
                  <div className={`pl-16 lg:pl-0 flex flex-col justify-center ${isEven ? 'lg:pr-16 lg:text-right' : 'lg:col-start-2 lg:pl-16 lg:text-left'}`}>
                    
                    {/* The Number */}
                    <div className="journey-num text-6xl md:text-7xl lg:text-[6rem] font-black text-brand-orange/20 font-sans tracking-tighter mb-4 leading-none transition-colors duration-500" dir="ltr">
                      {milestone.num}
                    </div>
                    
                    {/* The Title */}
                    <h3 className="journey-title text-3xl lg:text-4xl font-black text-brand-black mb-3">
                      {milestone.title}
                    </h3>
                    
                    {/* The Description */}
                    <p className="journey-desc text-lg lg:text-xl text-brand-gray font-medium max-w-sm">
                      {milestone.description}
                    </p>
                    
                  </div>

                  {/* Visual Block (Desktop Only) */}
                  {visualContent && (
                    <div className={`journey-visual hidden lg:flex items-center justify-center relative ${isEven ? 'lg:col-start-2' : 'lg:col-start-1 lg:row-start-1'}`}>
                      {visualContent}
                    </div>
                  )}

                  {/* Mobile timeline dot */}
                  <div className="lg:hidden absolute top-4 left-6 w-3 h-3 bg-brand-white border-2 border-brand-orange rounded-full -translate-x-[5px]" />
                  
                  {/* Desktop timeline dot */}
                  <div className="hidden lg:block absolute top-12 left-1/2 w-4 h-4 bg-brand-white border-2 border-brand-orange rounded-full -translate-x-1/2" />
                  
                </div>
              );
            })}
          </div>
          
        </div>

        {/* Transition to next chapter */}
        <div className="mt-32 lg:mt-48 w-full flex flex-col items-center justify-center text-center">
          <p className="journey-transition-text text-2xl lg:text-3xl font-black text-brand-orange whitespace-pre-line leading-relaxed mb-8">
            {content.transitionPhrase}
          </p>
          
          <div className="w-[1px] h-24 lg:h-32 bg-brand-orange/40 relative">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
          </div>
        </div>

      </Container>
    </Section>
  );
};
