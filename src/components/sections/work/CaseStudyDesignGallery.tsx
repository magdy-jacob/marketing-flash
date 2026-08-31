"use client";

import { useRef } from "react";
import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { DesignGalleryItem, Locale } from "@/data/types";

interface CaseStudyDesignGalleryProps {
  content?: DesignGalleryItem[];
  lang: Locale;
}

export const CaseStudyDesignGallery = ({ content, lang }: CaseStudyDesignGalleryProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  
  useGsap((gsap) => {
    if (!sectionRef.current || !content || content.length === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
    
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });
      
      tl.fromTo(".gallery-heading",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );

      tl.fromTo(".design-item",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" },
        "-=0.4"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, [content]);

  if (!content || content.length === 0) return null;

  return (
    <Section ref={sectionRef} className="py-24 lg:py-32 bg-brand-white">
      <Container>
        <div className="flex flex-col gap-12 lg:gap-20">
          
          <div className="gallery-heading text-center flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-brand-black leading-tight">
              {lang === 'ar' ? 'هنا التصميم اللي اتعمل.' : 'The Design Work.'}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {content.map((item, idx) => (
              <div 
                key={idx} 
                className="design-item group relative flex flex-col rounded-2xl overflow-hidden border border-brand-black/5 bg-brand-white"
              >
                <div className="relative w-full aspect-square md:aspect-[4/5] overflow-hidden">
                  <Image 
                    src={item.image} 
                    alt={item.alt || item.label || `Design item ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {item.label && (
                    <div className="absolute top-4 ltr:left-4 rtl:right-4 bg-brand-white/90 backdrop-blur-sm px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-xs font-bold text-brand-black">{item.label}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </Container>
    </Section>
  );
};
