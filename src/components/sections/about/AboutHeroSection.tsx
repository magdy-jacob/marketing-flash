"use client";

import Image from "next/image";
import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { AboutContentData } from "@/data/types";
import Link from "next/link";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useParams } from "next/navigation";

interface AboutHeroSectionProps {
  content: AboutContentData["hero"];
}

export const AboutHeroSection = ({ content }: AboutHeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const lang = params?.lang || "ar"; // Fallback to "ar" just in case

  const handleScrollToStory = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("our-story");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Background Flash text reveal
      tl.fromTo(".bg-flash-text", 
        { opacity: 0, y: 50 },
        { opacity: 0.03, y: 0, duration: 1.5, ease: "power3.out" }
      );

      // Text elements reveal
      tl.fromTo(".hero-text-line",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" },
        "-=1"
      );

      // Image reveal with diagonal chamfer (clip-path)
      if (imageRef.current) {
        tl.fromTo(imageRef.current,
          { 
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            scale: 1.05,
            opacity: 0
          },
          { 
            clipPath: "polygon(0% 0%, 100% 0%, 100% calc(100% - 3rem), calc(100% - 3rem) 100%, 0% 100%)",
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "power2.out"
          },
          "-=0.6"
        );
      }

      // CTA reveal
      tl.fromTo(".hero-cta",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" },
        "-=0.4"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section 
      ref={sectionRef} 
      className="relative  min-h-[100vh] pt-32 pb-24 lg:pt-40 lg:pb-32  overflow-hidden flex items-center"
    >
      {/* Background oversized typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-full text-center z-0 overflow-hidden" dir="ltr">
        <span className="bg-flash-text text-[18vw] font-black text-brand-black leading-none select-none uppercase tracking-tighter opacity-0 block">
          FLASH
        </span>
      </div>

      <Container className="relative z-10 w-full h-full">
        

        <div className="flex flex-col  lg:flex-row items-center lg:items-stretch justify-between gap-12 lg:gap-16">
          
          {/* Right Side: Typography (DOM first, appears right in RTL) */}
          <div ref={textRef} className="w-full lg:w-[55%] flex flex-col justify-center">
            
            <h1 className="flex flex-col gap-1 lg:gap-2 mb-8 leading-none">
              <span className="hero-text-line text-5xl md:text-6xl lg:text-7xl font-black text-brand-black tracking-tight">
                {content.headlineLine1}
              </span>
              <span className="hero-text-line text-5xl md:text-6xl lg:text-7xl font-black text-brand-black tracking-tight">
                {content.headlineLine2}
              </span>
              
              <span className="hero-text-line text-4xl md:text-5xl lg:text-6xl font-bold text-brand-gray mt-3 lg:mt-5 tracking-tight">
                {content.headlineLine3}
              </span>
              <span className="hero-text-line text-6xl md:text-7xl lg:text-8xl font-black text-brand-gray/80 -mt-1 lg:-mt-2 tracking-tight">
                {content.headlineLine4}
              </span>
              
              <span className="hero-text-line text-6xl md:text-7xl lg:text-8xl font-black text-brand-orange mt-3 lg:mt-5 tracking-tight">
                {content.headlineLine5}
              </span>
              <span className="hero-text-line text-[5.5rem] md:text-[7rem] lg:text-[8.5rem] font-black text-brand-orange -mt-2 lg:-mt-4 relative self-start leading-[1.1] tracking-tighter">
                {content.headlineLine6}
              </span>
            </h1>

            <p className="hero-text-line max-w-lg text-lg lg:text-xl text-brand-gray leading-relaxed mb-10 font-medium">
              {content.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 lg:gap-6">
            <MagneticButton className="cta-btn inline-block cursor-none">
              <Link href="#our-story" onClick={handleScrollToStory} className="hero-cta bg-brand-orange text-brand-white font-bold text-base lg:text-lg px-8 py-4 lg:py-5 rounded-[3px] w-full sm:w-auto text-center transition-transform hover:-translate-y-1">
                <button>
                  {content.ctaPrimary}
                </button>
              </Link>
            </MagneticButton>
            <MagneticButton className="cta-btn inline-block cursor-none">
              <Link href={`/${lang}/contact`}  className="hero-cta border-1 solid rounded-sm border-brand-black text-brand-black font-semibold text-base lg:text-lg px-8 py-4 lg:py-5  rounded-[3px] w-full sm:w-auto text-center transition-colors hover:bg-brand-black hover:text-brand-white">
                <button>
                  {content.ctaSecondary}
                </button>
              </Link>
            </MagneticButton>
            </div>
            
          </div>

          {/* Left Side: Image (DOM second, appears left in RTL) */}
          <div className="w-full lg:w-[40%] relative mt-8 lg:mt-0 flex lg:items-center">
            
            {/* Thin diagonal orange line accent crossing behind the image */}
            <div className="absolute top-[30%] -right-1/4 w-[150%] h-[1px] bg-brand-orange/40 -rotate-12 z-0 hidden lg:block" />
            <div className="absolute bottom-[20%] -left-1/4 w-[150%] h-[1px] bg-brand-orange/40 -rotate-12 z-0 hidden lg:block" />
            
            <div 
              ref={imageRef} 
              className="relative w-full aspect-[4/5] xl:aspect-[3/4] z-10 opacity-0 overflow-hidden bg-brand-black/5"
            >
              <Image
                src="/images/about_hero.jpg"
                alt="Marketing Flash Creative Team"
                fill
                priority
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out scale-105 hover:scale-100"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              
              {/* Overlay gradient to ensure it blends nicely with bg */}
              <div className="absolute inset-0 bg-brand-black/5 mix-blend-multiply pointer-events-none" />
            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
};
