"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { WorkProject } from "@/data/types";

interface ProjectInformationSectionProps {
  project: WorkProject;
  lang: string;
}

export const ProjectInformationSection = ({ project, lang }: ProjectInformationSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  
  const isAr = lang === 'ar';
  
  const labels = {
    client: isAr ? 'العميل' : 'Client',
    services: isAr ? 'الخدمات' : 'Services',
    duration: isAr ? 'المدة' : 'Duration',
    market: isAr ? 'النطاق' : 'Market',
  };

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%", // start when top of section is 85% down viewport
        }
      });

      tl.fromTo(".info-panel",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
      
      tl.fromTo(".info-group",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" },
        "-=0.4"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} className="py-12 lg:py-16 bg-brand-white">
      <Container>
        <div className="info-panel bg-white rounded-3xl border border-soft-gray p-8 lg:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.02)] opacity-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            
            {/* Client */}
            <div className="info-group">
              <span className="block text-xs font-bold text-brand-gray/60 uppercase tracking-wider mb-2">
                {labels.client}
              </span>
              <span className="text-base lg:text-lg font-bold text-brand-black">
                {project.client}
              </span>
            </div>

            {/* Services */}
            <div className="info-group">
              <span className="block text-xs font-bold text-brand-gray/60 uppercase tracking-wider mb-2">
                {labels.services}
              </span>
              <ul className="flex flex-wrap gap-x-1.5 gap-y-1">
                {project.services.map((service, idx) => (
                  <li key={idx} className="text-base lg:text-lg font-bold text-brand-black leading-tight">
                    {service}{idx < project.services.length - 1 ? (isAr ? "،" : ",") : ""}
                  </li>
                ))}
              </ul>
            </div>

            {/* Duration */}
            <div className="info-group">
              <span className="block text-xs font-bold text-brand-gray/60 uppercase tracking-wider mb-2">
                {labels.duration}
              </span>
              <span className="text-base lg:text-lg font-bold text-brand-black">
                {project.timeline}
              </span>
            </div>

            {/* Market */}
            <div className="info-group">
              <span className="block text-xs font-bold text-brand-gray/60 uppercase tracking-wider mb-2">
                {labels.market}
              </span>
              <span className="text-base lg:text-lg font-bold text-brand-black">
                {project.market}
              </span>
            </div>

          </div>
        </div>
      </Container>
    </Section>
  );
};
