"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { Testimonial, Locale } from "@/data/types";
import gsap from "gsap";

interface CaseStudyTestimonialSliderProps {
  content?: Testimonial[];
  lang: Locale;
}

export const CaseStudyTestimonialSlider = ({ content, lang }: CaseStudyTestimonialSliderProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const prefersReducedMotion = useRef(false);
  const total = content?.length || 0;

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const goToNext = () => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  useEffect(() => {
    if (total <= 1 || isHovering || prefersReducedMotion.current) return;
    
    timerRef.current = setInterval(goToNext, 5000);
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [total, isHovering]);

  useGsap((gsap) => {
    if (!sectionRef.current) return;
    if (prefersReducedMotion.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".testimonial-header",
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion.current) return;
    
    const elements = containerRef.current.querySelectorAll('.testimonial-content');
    
    gsap.fromTo(elements,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out", overwrite: true }
    );
  }, [activeIndex]);

  if (!content || total === 0) return null;

  const current = content[activeIndex];

  return (
    <Section ref={sectionRef} className="py-24 lg:py-40 bg-brand-black-section text-brand-white">
      <Container>
        <div 
          className="flex flex-col items-center text-center max-w-5xl mx-auto"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onTouchStart={() => setIsHovering(true)}
          onTouchEnd={() => setIsHovering(false)}
        >
          
          <div className="testimonial-header flex items-center justify-center gap-4 mb-16 lg:mb-24">
            <div className="h-[2px] w-8 bg-brand-orange"></div>
            <span className="text-sm md:text-base font-bold tracking-widest text-brand-orange uppercase">
              {lang === 'ar' ? 'آراء العملاء' : 'Client Testimonial'}
            </span>
            <div className="h-[2px] w-8 bg-brand-orange"></div>
          </div>
          
          <div ref={containerRef} className="flex flex-col items-center w-full min-h-[300px]">
            <p className="testimonial-content text-2xl md:text-4xl lg:text-5xl font-black leading-snug lg:leading-tight tracking-tight text-brand-white mb-12 lg:mb-16">
              "{current.quote}"
            </p>
            
            <div className="testimonial-content flex flex-col items-center gap-4">
              {current.image && (
                <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-brand-orange/30 mb-2">
                  <Image 
                    src={current.image} 
                    alt={current.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
              )}
              
              <div className="flex flex-col items-center">
                <h4 className="text-xl md:text-2xl font-black text-brand-white">
                  {current.name}
                </h4>
                <p className="text-sm md:text-base font-medium text-brand-orange-light mt-1">
                  {current.role}, {current.company}
                </p>
              </div>
            </div>
          </div>
          
          {total > 1 && (
            <div className="mt-16 flex items-center gap-3">
              {content.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`transition-all duration-300 rounded-full ${
                    activeIndex === idx 
                      ? 'w-8 h-2 bg-brand-orange' 
                      : 'w-2 h-2 bg-brand-white/20 hover:bg-brand-white/40'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          )}
          
        </div>
      </Container>
    </Section>
  );
};
