"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { AboutContentData } from "@/data/types";
import { StepBubbleFlow } from "@/components/ui/StepBubbleFlow";

interface AboutPhilosophySectionProps {
  content: AboutContentData["philosophy"];
}

export const AboutPhilosophySection = ({ content }: AboutPhilosophySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const beliefsRef = useRef<HTMLDivElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      
      // Beliefs Animation
      const beliefItems = gsap.utils.toArray<HTMLElement>(".belief-item");
      beliefItems.forEach((item, i) => {
        const num = item.querySelector(".belief-num");
        const title = item.querySelector(".belief-title");
        const desc = item.querySelector(".belief-desc");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
          }
        });

        tl.fromTo(num,
          { opacity: 0, x: i % 2 === 0 ? 30 : -30 }, // 0 and 2 are right logically (even in array, but visual offset depends on index)
          { opacity: 1, x: 0, duration: 1, ease: "power3.out" }
        )
        .fromTo([title, desc],
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" },
          "-=0.5"
        );
      });

      // Transition Block Animation
      const transitionTl = gsap.timeline({
        scrollTrigger: {
          trigger: transitionRef.current,
          start: "top 75%",
        }
      });

      transitionTl.fromTo(".transition-title",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.4"
      )
      .fromTo(".transition-desc",
        { opacity: 0 },
        { opacity: 1, duration: 1 },
        "-=0.4"
      );

      // Process Journey Animation is now handled by StepBubbleFlow component

      // Final transition phrase
      gsap.fromTo(".philosophy-transition-text",
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".philosophy-transition-text",
            start: "top 90%",
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} className="relative flex flex-col" noContainer>
      
      {/* PART 01: BELIEFS (Dark Section) */}
      <div ref={beliefsRef} className="bg-brand-black-section text-brand-white py-32 lg:py-48 w-full">
        <Container className="max-w-6xl mx-auto">
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-32 lg:mb-48 text-center tracking-tight">
            {content.beliefsTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-24 md:gap-y-48 gap-x-16 lg:gap-x-32 relative">
            
            {/* Subtle connecting rhythm (desktop) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-brand-white/5 -translate-x-1/2 z-0" />

            {content.beliefs.map((belief, idx) => {
              // Create asymmetry: Left items (odd index) push down on desktop
              const isRightSide = idx % 2 === 0; 
              
              return (
                <div 
                  key={idx} 
                  className={`belief-item flex flex-col relative z-10 ${
                    !isRightSide ? "md:mt-32" : ""
                  }`}
                >
                  <div className="flex flex-col max-w-sm mx-auto md:mx-0">
                    <span className="belief-num text-7xl lg:text-8xl font-black text-brand-orange/40 font-sans tracking-tighter mb-6 select-none" dir="ltr">
                      {belief.num}
                    </span>
                    <h3 className="belief-title text-3xl lg:text-4xl font-bold mb-4 text-brand-white">
                      {belief.title}
                    </h3>
                    <p className="belief-desc text-lg lg:text-xl text-brand-white/60 font-medium leading-relaxed">
                      {belief.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </Container>
      </div>

      {/* PART 02: TRANSITION & PROCESS (Light Section) */}
      <div className=" py-32 lg:py-48 w-full relative overflow-hidden">
        
        {/* Visual connection line from dark to light */}
        <div className="absolute top-0 left-1/2 w-[1px] h-32 bg-gradient-to-b from-brand-orange to-transparent -translate-x-1/2" />

        <Container className="max-w-6xl mx-auto flex flex-col items-center text-center">
          
          {/* Transition Block */}
          <div ref={transitionRef} className="flex flex-col items-center max-w-3xl mb-40 lg:mb-56">
            
            
            <h2 className="transition-title text-5xl md:text-6xl lg:text-8xl font-black text-brand-black mb-12 tracking-tight leading-tight">
              {content.transitionTitle}
            </h2>
            
            <p className="transition-desc text-xl lg:text-3xl text-brand-gray text-start font-medium leading-relaxed whitespace-pre-line border-s-4 border-brand-orange/30 ps-6 text-left" dir="auto">
              {content.transitionDescription}
            </p>
          </div>

          {/* Our Thinking Process Block */}
          <StepBubbleFlow steps={content.process} />

          {/* Final Transition to Next Chapter */}
          <div className="mt-20 lg:mt-32 w-full flex flex-col items-center justify-center text-center">
            <p className="philosophy-transition-text text-2xl lg:text-4xl font-black text-brand-orange whitespace-pre-line leading-relaxed mb-8">
              {content.nextChapterPhrase}
            </p>
            
            <div className="w-[1px] h-24 lg:h-32 bg-brand-orange/40 relative">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-brand-orange" />
            </div>
          </div>

        </Container>
      </div>

    </Section>
  );
};
