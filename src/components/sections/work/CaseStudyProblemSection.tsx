"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { WorkProject, Locale } from "@/data/types";
import Image from "next/image";

interface CaseStudyProblemSectionProps {
  project: WorkProject;
  lang: Locale;
}

export const CaseStudyProblemSection = ({ project, lang }: CaseStudyProblemSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  
  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });

      // Right Problem panel fades in (appears first in DOM)
      tl.fromTo(".problem-panel",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
      
      // Left Discovery panel fades in
      tl.fromTo(".discovery-panel",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      );

      // Key metrics reveal
      tl.fromTo(".metric-item",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power2.out" },
        "-=0.4"
      );

      // Image reveal if exists
      if (project.problem.image) {
        tl.fromTo(".problem-image",
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
          "-=0.4"
        );
      }

    }, sectionRef);

    return () => ctx.revert();
  }, [project.problem.image]);

  return (
    <Section ref={sectionRef} className="py-16 lg:py-24 bg-brand-white">
      <Container>
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-stretch">
          
          {/* Problem Panel (DOM First -> Top on mobile, Right in RTL, Left in LTR) */}
          <div className="problem-panel flex-1 bg-brand-white rounded-3xl p-8 lg:p-14 border border-brand-black/5 shadow-sm">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-brand-black mb-6">
              {project.problem.title}
            </h2>
            <div className="text-base md:text-lg lg:text-xl font-medium text-brand-gray leading-relaxed space-y-6">
              <p>{project.problem.content}</p>
            </div>
            
            {project.problem.image && (
              <div className="problem-image mt-10 relative w-full aspect-video rounded-xl overflow-hidden border border-brand-black/10">
                <Image 
                  src={project.problem.image} 
                  alt={project.problem.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>

          {/* Discovery Panel (DOM Second -> Bottom on mobile, Left in RTL, Right in LTR) */}
          <div className="discovery-panel flex-1 bg-brand-black rounded-3xl p-8 lg:p-14 border border-brand-black/5 shadow-sm flex flex-col">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-brand-white mb-10">
              {project.discovery.title}
            </h2>
            
            <div className="flex flex-col justify-center flex-1 gap-10">
              {project.discovery.insights.map((insight, idx) => (
                <div key={idx} className="metric-item border-l-4 rtl:border-r-4 rtl:border-l-0 border-brand-orange pl-6 rtl:pl-0 rtl:pr-6">
                  <div className="text-4xl md:text-5xl lg:text-[4rem] font-black text-brand-orange mb-2 tracking-tighter">
                    {insight.value}
                  </div>
                  <div className="text-base md:text-lg lg:text-xl font-bold text-brand-white/80">
                    {insight.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
};
