"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { AboutContent } from "@/data/types";

interface AboutCapabilitiesSectionProps {
  content: AboutContent["capabilities"];
}

export const AboutCapabilitiesSection = ({ content }: AboutCapabilitiesSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      
      // Header Animation
      gsap.fromTo(".cap-header",
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          stagger: 0.15, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );

      // Scroll Pipeline Line & Nodes Animation (Desktop & Mobile)
      const pipelineTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
          end: "bottom 80%",
          scrub: 1,
        }
      });

      // Animate lines (both desktop and mobile)
      pipelineTl.to(".cap-pipeline-active", { scaleX: 1, duration: 1, ease: "none" }, 0);
      pipelineTl.to(".cap-pipeline-mobile-active", { scaleY: 1, duration: 1, ease: "none" }, 0);

      // Reveal each capability as the scroll reaches it
      const capabilities = gsap.utils.toArray<HTMLElement>(".cap-item");
      capabilities.forEach((item, i) => {
        
        gsap.fromTo(item,
          { opacity: 0, y: 40 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
            }
          }
        );

        // Signal node activation synchronously with the line
        const nodes = item.querySelectorAll(".cap-node");
        if (nodes.length > 0) {
          const position = capabilities.length > 1 ? i / (capabilities.length - 1) : 0;
          pipelineTl.to(nodes, {
            backgroundColor: "var(--color-brand-orange)",
            scale: 1.2,
            duration: 0.1,
          }, Math.max(0, position - 0.05));
        }
      });

      // Final Transition Phrase
      gsap.fromTo(transitionRef.current,
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: transitionRef.current,
            start: "top 85%",
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} className="relative py-32 lg:py-48 bg-[#F6F5F2] overflow-hidden">
      
      {/* Background oversized watermark for texture */}
      <div className="absolute top-[20%] md:top-[12.5%] lg:top-[19%] left-1/2 -translate-x-1/2 text-[20vw] font-black text-brand-black/5 leading-none select-none pointer-events-none z-0 tracking-tighter whitespace-nowrap" dir="ltr">
        PIPELINE
      </div>

      <Container className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">
        
        {/* Header Block */}
        <div className="flex flex-col mb-32 lg:mb-48 max-w-3xl">
          
          <h2 className="cap-header text-5xl md:text-6xl lg:text-7xl font-black text-brand-black mb-6 tracking-tight">
            {content.title}
          </h2>
          <p className="cap-header text-xl lg:text-2xl text-brand-gray font-medium">
            {content.subtitle}
          </p>
        </div>

        {/* The Pipeline (Desktop & Mobile) */}
        <div ref={containerRef} className="relative w-full py-10">
          
          {/* Desktop Line */}
          <div className="hidden xl:block absolute top-1/2 left-0 right-0 h-[1px] bg-brand-black/10 -translate-y-1/2 z-0" />
          <div className="cap-pipeline-active hidden xl:block absolute top-1/2 left-0 right-0 h-[2px] bg-brand-orange -translate-y-1/2 z-10 origin-left rtl:origin-right" style={{ transform: "scaleX(0)" }} />

          {/* Mobile Line */}
          <div className="xl:hidden absolute top-0 bottom-0 right-8 md:right-16 w-[1px] bg-brand-black/10 z-0" />
          <div className="cap-pipeline-mobile-active xl:hidden absolute top-0 bottom-0 right-8 md:right-16 w-[2px] bg-brand-orange z-10 origin-top" style={{ transform: "scaleY(0)" }} />

          {/* Capabilities Grid / Flex */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-16 xl:gap-0 relative z-20 xl:h-[400px]">
            
            {content.services.map((service, idx) => {
              // Alternate vertical placement on desktop: up, down, up, down...
              const isTop = idx % 2 === 0;

              return (
                <div 
                  key={idx} 
                  className="cap-item group relative flex flex-col w-full xl:w-auto xl:h-full xl:justify-center xl:flex-1"
                >
                  
                  {/* Connection Node (Desktop) */}
                  <div className="hidden xl:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-brand-white border-2 border-brand-black/20 cap-node transition-colors duration-500 z-10" />

                  {/* Connection Node (Mobile) */}
                  <div className="xl:hidden absolute right-8 md:right-16 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 rounded-full bg-brand-white border-2 border-brand-black/20 cap-node z-10" />

                  {/* Content Container */}
                  <div className={`pr-16 md:pr-32 xl:pr-0 cursor-default flex flex-col items-start xl:items-center text-right xl:text-center w-full xl:absolute xl:left-1/2 xl:-translate-x-1/2 ${
                    isTop ? "xl:bottom-[calc(50%+2.5rem)]" : "xl:top-[calc(50%+2.5rem)]"
                  }`}>
                    
                    {/* Visual Hover Element (Abstract frame) */}
                    <div className="absolute inset-0 bg-brand-white border border-brand-black/5 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 -z-10 shadow-xl rounded-sm pointer-events-none hidden xl:block -m-6" />

                    {/* Service Name */}
                    <h3 
                      className="text-2xl sm:text-3xl md:text-4xl xl:text-2xl 2xl:text-3xl font-black text-brand-black/40 group-hover:text-brand-black transition-colors duration-300 font-sans tracking-tight uppercase"
                      dir="ltr"
                    >
                      {service.name}
                    </h3>

                    {/* Arabic Description */}
                    <div className="mt-2 xl:mt-3 overflow-hidden h-auto xl:h-0 group-hover:h-[60px] transition-all duration-500 opacity-100 xl:opacity-0 group-hover:opacity-100 flex justify-start xl:justify-center w-full">
                      <p className="text-sm text-brand-gray font-medium max-w-[200px] leading-snug">
                        {service.description}
                      </p>
                    </div>

                    {/* Orange Dot Indicator (Mobile) */}
                    <div className="w-8 h-[2px] bg-brand-orange mt-4 transform origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300 xl:hidden" />
                  </div>

                </div>
              );
            })}

          </div>
        </div>

        {/* Transition Block */}
        <div ref={transitionRef} className="mt-32 lg:mt-56 w-full flex flex-col items-center justify-center text-center">
          <p className="text-2xl lg:text-4xl font-black text-brand-orange whitespace-pre-line leading-relaxed mb-8">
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
