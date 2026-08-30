"use client";

import { useRef } from "react";
import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { ReelItem, Locale } from "@/data/types";

interface CaseStudyReelsSectionProps {
  content?: ReelItem[];
  lang: Locale;
}

export const CaseStudyReelsSection = ({ content, lang }: CaseStudyReelsSectionProps) => {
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
      
      tl.fromTo(".reels-chapter",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
      );

      tl.fromTo(".reels-heading",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      );

      tl.fromTo(".reel-main",
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
        "-=0.4"
      );

      tl.fromTo(".reel-support",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power2.out" },
        "-=0.6"
      );

      tl.fromTo(".reel-metric",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.2)" },
        "-=0.4"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, [content]);

  if (!content || content.length === 0) return null;

  const mainReel = content[0];
  const supportingReels = content.slice(1, 3);

  return (
    <Section ref={sectionRef} className="py-24 lg:py-40 bg-[#0A0D14] text-brand-white">
      <Container>
        <div className="flex flex-col gap-16 lg:gap-24">
          
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 justify-between items-start">
            <div className="max-w-2xl">
              <div className="reels-chapter flex items-center gap-4 mb-6">
                <div className="h-[2px] w-8 bg-brand-orange"></div>
                <span className="text-sm md:text-base font-bold tracking-widest text-brand-orange uppercase">
                  06 / {lang === 'ar' ? 'نتائج المحتوى المرئي' : 'Video Performance'}
                </span>
              </div>
              <h2 className="reels-heading text-4xl md:text-5xl lg:text-7xl font-black text-brand-white leading-tight">
                {lang === 'ar' ? 'من الكرياتيف...' : 'From Creative...'}
                <br />
                <span className="text-brand-orange">{lang === 'ar' ? 'للنتيجة.' : 'To Result.'}</span>
              </h2>
            </div>
            
            <div className="reels-heading max-w-md lg:mt-auto">
              <p className="text-lg md:text-xl font-medium text-brand-white/70 leading-relaxed">
                {lang === 'ar' 
                  ? 'استراتيجية المحتوى اتبنت على فيديوهات قصيرة تخطف الانتباه وتوصل الفكرة بسرعة، مع تحسين مستمر بناءً على أداء كل محتوى.' 
                  : 'The content strategy was built on short, attention-grabbing videos that deliver the idea quickly, with continuous optimization based on performance.'}
              </p>
            </div>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Main Reel */}
            {mainReel && (
              <div className="reel-main w-full lg:w-1/2 xl:w-5/12 relative group">
                <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden border border-brand-white/10 bg-brand-white/5">
                  <Image 
                    src={mainReel.image} 
                    alt={mainReel.title || "Main Reel"}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14]/90 via-transparent to-transparent"></div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col gap-6">
                    {mainReel.metrics && mainReel.metrics.map((metric, idx) => (
                      <div key={idx} className="reel-metric flex flex-col gap-1">
                        <span className={`text-4xl md:text-5xl font-black tracking-tighter ${idx === 0 ? 'text-brand-orange' : 'text-brand-white'}`}>
                          {metric.value}
                        </span>
                        <span className="text-sm md:text-base font-bold text-brand-white/80 uppercase tracking-wider">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {/* Supporting Reels */}
            <div className="w-full lg:w-1/2 xl:w-7/12 flex flex-col sm:flex-row gap-8 lg:gap-12">
              {supportingReels.map((reel, idx) => (
                <div 
                  key={idx} 
                  className={`reel-support w-full sm:w-1/2 group relative flex flex-col ${idx === 0 ? 'lg:mt-16' : 'lg:mt-40'}`}
                >
                  <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden border border-brand-white/10 bg-brand-white/5 mb-6">
                    <Image 
                      src={reel.image} 
                      alt={`Supporting Reel ${idx + 1}`}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  
                  {reel.metrics && reel.metrics.map((metric, mIdx) => (
                    <div key={mIdx} className="reel-metric flex flex-col gap-1 ltr:pl-4 rtl:pr-4 border-l-2 rtl:border-l-0 rtl:border-r-2 border-brand-orange/50">
                      <span className="text-3xl md:text-4xl font-black text-brand-white tracking-tighter">
                        {metric.value}
                      </span>
                      <span className="text-sm font-bold text-brand-orange uppercase tracking-wider">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            
          </div>
          
        </div>
      </Container>
    </Section>
  );
};
