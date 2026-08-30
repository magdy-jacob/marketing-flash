"use client";

import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";

export interface StepBubbleFlowProps {
  steps: {
    num: string;
    title: string;
    description?: string;
  }[];
}

export const StepBubbleFlow = ({ steps }: StepBubbleFlowProps) => {
  const processRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!processRef.current) return;

    const ctx = gsap.context(() => {
      const processItems = gsap.utils.toArray<HTMLElement>(".process-item");
      
      // Animate the line connecting steps
      gsap.fromTo(".process-line-active",
        { scaleX: 0 },
        { 
          scaleX: 1, 
          duration: 1.5, 
          ease: "none",
          scrollTrigger: {
            trigger: processRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 0.5
          }
        }
      );

      processItems.forEach((item, i) => {
        gsap.fromTo(item,
          { opacity: 0, y: 30 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            ease: "power2.out",
            scrollTrigger: {
              trigger: processRef.current,
              start: `top ${70 - (i * 5)}%`,
            }
          }
        );
      });
    }, processRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={processRef} className="w-full relative pt-12 pb-24">
      {/* The Background Line (Horizontal) */}
      <div className="hidden md:block absolute top-[88px] left-0 right-0 h-[2px] bg-brand-black/5 z-0" />
      
      {/* The Active Animated Line */}
      <div className="process-line-active hidden md:block absolute top-[88px] left-0 right-0 h-[2px] bg-brand-orange z-0 ltr:origin-left rtl:origin-right" style={{ transform: "scaleX(0)" }} />
      
      {/* The Steps */}
      <div className="flex flex-col md:flex-row justify-between relative z-10 gap-16 md:gap-4">
        {steps.map((step, idx) => (
          <div key={idx} className="process-item flex flex-col items-center flex-1 relative text-center">
            
            {/* Step Marker */}
            <div className="w-20 h-20 bg-brand-white border-4 border-[#F6F5F2] rounded-full flex items-center justify-center shadow-sm mb-6 relative z-10 group">
              <div className="w-3 h-3 bg-brand-black rounded-full group-hover:bg-brand-orange transition-colors duration-300" />
              <span className="absolute -top-8 font-sans font-black text-brand-orange/30 text-2xl select-none" dir="ltr">{step.num}</span>
            </div>
            
            {/* Step Content */}
            <h3 className="text-3xl font-black text-brand-black mb-3">
              {step.title}
            </h3>
            {step.description && (
              <p className="text-lg text-brand-gray font-medium">
                {step.description}
              </p>
            )}

            {/* Mobile vertical line connecting steps */}
            {idx < steps.length - 1 && (
              <div className="md:hidden absolute top-20 bottom-[-4rem] left-1/2 w-[2px] bg-brand-orange/20 -translate-x-1/2 z-0" />
            )}

          </div>
        ))}
      </div>
    </div>
  );
};
