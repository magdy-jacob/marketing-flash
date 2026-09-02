"use client";

import Image from "next/image";
import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { WorkProject } from "@/data/types";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CaseStudyHeroSectionProps {
  project: WorkProject;
  lang: string;
}

export const CaseStudyHeroSection = ({ project, lang }: CaseStudyHeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Background Client Name text reveal (like FLASH in WorkHero)
      tl.fromTo(".bg-client-text", 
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


    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section 
      ref={sectionRef} 
      className="relative min-h-[100vh] pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden flex items-center bg-brand-white"
      noContainer
    >
      {/* Background oversized typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-full text-center z-0 overflow-hidden" dir="ltr">
        <span className="bg-client-text text-[15vw] font-black text-brand-black leading-none select-none uppercase tracking-tighter opacity-0 block whitespace-nowrap">
          {project.client}
        </span>
      </div>

      <Container className="relative z-10 w-full h-full">
        
        

        <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-12 lg:gap-16">
          
          {/* Right Side: Typography (DOM first, appears right in RTL) */}
          <div ref={textRef} className="w-full lg:w-[55%] flex flex-col justify-center">
            
            <div className="hero-text-line flex items-center gap-4 mb-6">
              {project.clientLogo ? (
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-soft-gray bg-white">
                  <Image src={project.clientLogo} alt={project.client} fill className="object-contain p-2" />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange font-bold text-xl">
                  {project.client ? (
                  <span className="font-bold text-brand-orange text-lg lg:text-xl relative z-10 flex items-center justify-center w-full h-full">
                    {project.client.charAt(0).toUpperCase()}
                  </span>
                ) : (
                  <span className="font-bold text-brand-orange text-lg lg:text-xl relative z-10 flex items-center justify-center w-full h-full">
                    ?
                  </span>
                )}
                </div>
              )}
              <span className="text-xl font-bold text-brand-black">
                {project.client}
              </span>
              <span className="text-sm font-bold text-brand-orange-light bg-brand-orange/10 px-3 py-1 rounded-full">
                {project.category}
              </span>
            </div>
            
            <h1 className="hero-text-line text-4xl md:text-5xl lg:text-[4rem] font-black text-brand-black tracking-tight leading-[1.1] mb-8">
              {project.title}
            </h1>

            <p className="hero-text-line max-w-lg text-lg lg:text-xl text-brand-gray leading-relaxed mb-10 font-medium">
              {project.summary}
            </p>


            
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
                src={project.image}
                alt={project.title}
                fill
                priority
                className="object-cover transition-all duration-700 ease-out scale-105 hover:scale-100"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              
              {/* Overlay gradient to ensure it blends nicely with bg */}
              <div className="absolute inset-0 bg-brand-black/0 mix-blend-multiply pointer-events-none" />
            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
};
