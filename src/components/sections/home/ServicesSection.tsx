"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { Lightbulb, PenTool, FileEdit, Palette, Video, TrendingUp } from "lucide-react";
import { HomeContentData } from "@/data/types";

const ICONS = [Lightbulb, PenTool, FileEdit, Palette, Video, TrendingUp];

interface ServicesSectionProps {
  content: HomeContentData["services"];
}

export const ServicesSection = ({ content }: ServicesSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 25%",
            scrub: 1,
          }
        });

        // 1. Heading slides from right
        tl.fromTo(".services-heading-black", { opacity: 0, x: 100 }, { opacity: 1, x: 0 });
        tl.fromTo(".services-heading-gray", { opacity: 0, x: 100 }, { opacity: 1, x: 0 }, "<");

        // 2. Supporting text slides from left
        tl.fromTo(".services-desc", { opacity: 0, x: -100 }, { opacity: 1, x: 0 }, "<");

        // 3. Divider
        tl.fromTo(".services-divider", { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1 }, "<");

        // 4. Services (staggered upward)
        tl.fromTo(".service-item", 
          { opacity: 0, y: 40 }, 
          { opacity: 1, y: 0, stagger: 0.1 }, 
          "<0.2"
        );
      });

      mm.add("(max-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 45%",
            scrub: 1,
          }
        });

        tl.fromTo(".services-heading-black", { opacity: 0, y: 25 }, { opacity: 1, y: 0 });
        tl.fromTo(".services-heading-gray", { opacity: 0, y: 25 }, { opacity: 1, y: 0 }, "<");

        tl.fromTo(".services-desc", { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, "<0.1");

        tl.fromTo(".services-divider", { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1 }, "<");

        tl.fromTo(".service-item", 
          { opacity: 0, y: 20 }, 
          { opacity: 1, y: 0, stagger: 0.1 }, 
          "<0.2"
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section className="py-32 lg:py-48 bg-brand-white overflow-hidden">
      <Container>
        <div ref={sectionRef} className="relative w-full max-w-7xl mx-auto flex flex-col">
          
          {/* Header Area */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between w-full mb-12 lg:mb-16 gap-8">
            
            {/* Right: Heading */}
            <h2 className="text-[3rem] sm:text-[4rem] lg:text-[5.5rem] xl:text-[6.5rem] font-extrabold leading-[1.1] tracking-tight">
              <span className="services-heading-black block text-brand-black">
                {content.headlineTop}
              </span>
              <span className="services-heading-gray block text-brand-gray">
                {content.headlineBottom}
              </span>
            </h2>

            {/* Left: Supporting Text */}
            <p className="services-desc text-sm lg:text-base text-brand-gray max-w-[280px] leading-relaxed lg:pb-6 text-start lg:text-start">
              {content.description}
            </p>

          </div>

          {/* Divider */}
          <div className="services-divider w-full h-[1px] bg-soft-gray mb-24 lg:mb-32 origin-right" />

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 lg:gap-y-32 gap-x-12">
            {content.items.map((service, index) => {
              const Icon = ICONS[index % ICONS.length];
              return (
                <div key={service.id} className="service-item flex flex-col items-center text-center group cursor-default">
                  
                  {/* Icon */}
                  <div className="mb-6 lg:mb-8 transform group-hover:-translate-y-1 transition-transform duration-300 ease-out">
                    <Icon className="w-8 h-8 lg:w-10 lg:h-10 text-brand-orange stroke-[1.5]" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl lg:text-2xl font-bold text-brand-black mb-3 lg:mb-4 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm lg:text-base text-brand-gray leading-relaxed max-w-[260px] group-hover:text-brand-black/80 transition-colors duration-300">
                    {service.description}
                  </p>
  
                </div>
              );
            })}
          </div>

        </div>
      </Container>
    </Section>
  );
};
