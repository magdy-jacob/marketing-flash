"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { ProcessContent } from "@/data/types";
import { ArrowRight } from "lucide-react";

interface WorkProcessSectionProps {
  content: ProcessContent;
  showArrows?: boolean;
}

export const WorkProcessSection = ({ content, showArrows = false }: WorkProcessSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;
    
    // We check media query for desktop vs mobile to animate the correct line
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });

      // Headline fade in
      tl.fromTo(".process-headline-1",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      )
      .fromTo(".process-headline-2",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      );

      // Line animate (draw from start to end)
      if (isDesktop && lineRef.current) {
        tl.fromTo(lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "power2.inOut" },
          "-=0.2"
        );
      } else if (!isDesktop && mobileLineRef.current) {
        tl.fromTo(mobileLineRef.current,
          { scaleY: 0 },
          { scaleY: 1, duration: 1.2, ease: "power2.inOut" },
          "-=0.2"
        );
      }

      // Stages fade in/out on scroll
      const stages = gsap.utils.toArray<HTMLElement>(".process-stage");
      stages.forEach((stage, index) => {
        gsap.fromTo(stage,
          { opacity: 0, y: 40 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            ease: "power3.out",
            scrollTrigger: {
              trigger: stage,
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play reverse play reverse",
            }
          }
        );
      });
      
      // Arrows animate
      if (showArrows) {
        const desktopArrows = gsap.utils.toArray<HTMLElement>(".process-arrow-desktop");
        const mobileArrows = gsap.utils.toArray<HTMLElement>(".process-arrow-mobile");
        
        const animateArrows = (arrows: HTMLElement[]) => {
          arrows.forEach((arrow, index) => {
            gsap.fromTo(arrow,
              { opacity: 0, scale: 0.8 },
              { 
                opacity: 1, 
                scale: 1,
                duration: 0.6, 
                ease: "back.out(1.5)",
                scrollTrigger: {
                  trigger: stages[index],
                  start: "top 75%",
                  toggleActions: "play reverse play reverse",
                }
              }
            );
          });
        };
        
        if (isDesktop) {
          animateArrows(desktopArrows);
        } else {
          animateArrows(mobileArrows);
        }
      }
      
      // Transition text
      if (content.transition) {
        gsap.fromTo(".process-transition-text",
          { opacity: 0, y: 20 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 1, 
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".process-transition-text",
              start: "top 90%",
              toggleActions: "play reverse play reverse",
            }
          }
        );
      }

    }, sectionRef);

    return () => ctx.revert();
  }, [content.transition, showArrows]);

  return (
    <Section ref={sectionRef} className="bg-soft-gray py-24 lg:py-40 relative overflow-hidden" noContainer>
      <Container className="max-w-7xl mx-auto flex flex-col relative z-10">
        
        {/* Headline */}
        <div ref={headlineRef} className="mb-24 lg:mb-32 flex flex-col max-w-4xl">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight leading-[1.1]">
            <span className="process-headline-1 block text-brand-black-section mb-2">{content.headlineLine1}</span>
            <span className="process-headline-2 block text-brand-orange">{content.headlineLine2}</span>
          </h2>
        </div>

        {/* Process Stages */}
        <div className="relative w-full">
          {/* Connecting Line - Desktop (Horizontal) */}
          <div 
            ref={lineRef} 
            className="hidden lg:block absolute top-[40%] ltr:left-0 rtl:right-0 h-[2px] bg-brand-orange/40 z-0 ltr:origin-left rtl:origin-right" 
            style={{ width: "100%" }} 
          >
            {showArrows && content.steps.slice(0, -1).map((_, i) => (
              <div 
                key={i} 
                className="process-arrow-desktop absolute top-1/2 -translate-y-1/2 flex items-center justify-center text-brand-orange bg-soft-gray w-10 h-10 rounded-full border-2 border-brand-orange/20"
                style={{ 
                  left: `calc(${(i + 1) * (100 / content.steps.length)}% - 1.25rem)` 
                }}
              >
                <ArrowRight className="w-5 h-5 ltr:rotate-0 rtl:rotate-180" />
              </div>
            ))}
          </div>
          
          {/* Connecting Line - Mobile (Vertical) */}
          <div 
            ref={mobileLineRef} 
            className="block lg:hidden absolute top-0 ltr:left-[1.875rem] rtl:right-[1.875rem] bottom-0 w-[2px] bg-brand-orange/40 z-0 origin-top" 
          >
            {showArrows && content.steps.slice(0, -1).map((_, i) => (
              <div 
                key={i} 
                className="process-arrow-mobile absolute ltr:-left-[1.125rem] rtl:-right-[1.125rem] flex items-center justify-center text-brand-orange bg-soft-gray w-9 h-9 rounded-full border-2 border-brand-orange/20"
                style={{ 
                  top: `calc(${(i + 1) * (100 / content.steps.length)}% - 1.125rem)` 
                }}
              >
                <ArrowRight className="w-4 h-4 rotate-90" />
              </div>
            ))}
          </div>

          {/* Cards Container */}
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-start gap-12 lg:gap-8 relative z-10 ltr:pl-16 rtl:pr-16 lg:ltr:pl-0 lg:rtl:pr-0">
            {content.steps.map((step, idx) => {
              // Offset alternating cards on desktop
              const isEven = idx % 2 === 0;
              const desktopOffset = !isEven ? "lg:mt-24" : "";

              return (
                <div 
                  key={idx} 
                  className={`process-stage flex-1 group ${desktopOffset}`}
                >
                  <div className="bg-white border border-brand-black/5 rounded-2xl p-6 md:p-8 flex flex-col h-full shadow-sm hover:shadow-md transition-all duration-300 lg:hover:-translate-y-1 relative">
                    
                    {/* Mobile Node Dot */}
                    <div className="lg:hidden absolute top-8 ltr:-left-[2.15rem] rtl:-right-[2.15rem] w-3 h-3 rounded-full bg-brand-orange border-4 border-brand-white box-content" />

                    <div className="flex flex-col mb-4">
                      <span className="text-5xl md:text-6xl font-black text-brand-orange-light/70 mb-4 select-none tracking-tighter" dir="ltr">
                        {step.number}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold text-brand-black-section mb-2">
                        {step.title}
                      </h3>
                      <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-brand-gray/60">
                        {step.englishLabel}
                      </span>
                    </div>

                    {step.description && (
                      <p className="text-brand-gray/80 text-base md:text-lg font-medium mt-auto pt-6 border-t border-brand-black/5 leading-relaxed">
                        {step.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Transition */}
        {content.transition && (
          <div className="mt-32 lg:mt-48 w-full flex flex-col items-center justify-center text-center">
            <p className="process-transition-text text-2xl lg:text-4xl font-black text-brand-orange whitespace-pre-line leading-relaxed">
              {content.transition}
            </p>
          </div>
        )}

      </Container>
    </Section>
  );
};
