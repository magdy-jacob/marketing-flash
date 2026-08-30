"use client";

import { useRef } from "react";
import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { MetaPerformance, Locale } from "@/data/types";

interface CaseStudyMetaSectionProps {
  content?: MetaPerformance;
  lang: Locale;
}

export const CaseStudyMetaSection = ({ content, lang }: CaseStudyMetaSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  
  useGsap((gsap) => {
    if (!sectionRef.current || !content || content.screenshots.length === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
    
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });
      
      tl.fromTo(".meta-chapter",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
      );

      tl.fromTo(".meta-heading",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      );

      tl.fromTo(".meta-metric",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" },
        "-=0.4"
      );

      tl.fromTo(".meta-screenshot",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" },
        "-=0.4"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, [content]);

  if (!content || content.screenshots.length === 0) return null;

  return (
    <Section ref={sectionRef} className="py-24 lg:py-40 bg-[#f0f0f0]">
      <Container>
        <div className="flex flex-col gap-16 lg:gap-24">
          
          <div className="flex flex-col lg:flex-row gap-12 justify-between items-start">
            <div className="max-w-3xl">
              <div className="meta-chapter flex items-center gap-4 mb-6">
                <div className="h-[2px] w-8 bg-brand-orange"></div>
                <span className="text-sm md:text-base font-bold tracking-widest text-brand-orange uppercase">
                  07 / Meta Performance
                </span>
              </div>
              <h2 className="meta-heading text-4xl md:text-5xl lg:text-7xl font-black text-brand-black leading-tight mb-8">
                {lang === 'ar' ? 'والشغل ده...' : 'And this work...'}
                <br />
                <span className="text-brand-orange">{lang === 'ar' ? 'كان وراه أرقام.' : 'Had numbers behind it.'}</span>
              </h2>
              
              <p className="meta-heading text-lg md:text-xl font-medium text-brand-gray leading-relaxed max-w-2xl">
                {lang === 'ar'
                  ? 'استهداف دقيق للشريحة المناسبة، توزيع ذكي للميزانية، واختبار مستمر للإعلانات عشان نوصل لأفضل عائد على الاستثمار (ROAS).'
                  : 'Precise targeting of the right audience, smart budget allocation, and continuous ad testing to achieve the best Return on Ad Spend (ROAS).'}
              </p>
            </div>

            {content.metrics && content.metrics.length > 0 && (
              <div className="flex flex-row lg:flex-col flex-wrap gap-8 lg:gap-10 lg:min-w-[250px] lg:mt-auto bg-white/50 p-8 rounded-3xl border border-brand-black/5">
                {content.metrics.map((metric, idx) => (
                  <div key={idx} className="meta-metric flex flex-col gap-2">
                    <span className="text-4xl md:text-5xl font-black text-brand-orange tracking-tighter">
                      {metric.value}
                    </span>
                    <span className="text-sm md:text-base font-bold text-brand-black uppercase tracking-wider">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {content.screenshots.map((screenshot, idx) => (
              <div 
                key={idx} 
                className="meta-screenshot group relative rounded-2xl overflow-hidden bg-white shadow-sm border border-brand-black/5 transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
              >
                <div className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-[4/3] lg:aspect-square overflow-hidden bg-gray-100 p-2 sm:p-4">
                  <div className="relative w-full h-full rounded-lg overflow-hidden shadow-sm border border-brand-black/5">
                    <Image 
                      src={screenshot} 
                      alt={`Meta Performance Screenshot ${idx + 1}`}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </Container>
    </Section>
  );
};
