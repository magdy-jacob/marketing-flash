"use client";

import Image from "next/image";
import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { HomeContentData } from "@/data/types";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface HeroSectionProps {
  content: HomeContentData["hero"];
}

export const HeroSection = ({ content }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop animation (Screens > 768px)
      mm.add("(min-width: 769px)", () => {
        const tl = gsap.timeline();

        // Image reveal with smooth chamfer animation
        tl.fromTo(".hero-image",
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 100% 100%, 0% 100%, 0% 0%)",
            scale: 1.05,
            opacity: 0
          },
          {
            clipPath: "polygon(2rem 0%, 100% 0%, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0% 100%, 0% 2rem)",
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: "power3.inOut"
          },
          "+=0.2"
        );

        // Top box reveal (Slides in from the right)
        tl.fromTo(".hero-top-box",
          { opacity: 0, x: 30 },
          { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
          "-=1.0"
        );

        // Bottom box reveal (Slides in from the left)
        tl.fromTo(".hero-bottom-box",
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
          "-=0.8"
        );

        // Bottom stats reveal
        tl.fromTo(".hero-bottom-stats > div",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power2.out" },
          "-=0.5"
        );

        // Hero exit animation tied to scroll
        gsap.to(heroRef.current, {
          opacity: 0,
          x: -100,
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          }
        });
      });

      // Mobile animation (Screens <= 768px): purely vertical (y), NO horizontal movement (x)
      mm.add("(max-width: 768px)", () => {
        const tl = gsap.timeline();

        tl.fromTo(".hero-image",
          { opacity: 0, scale: 0.98 },
          { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }
        );

        tl.fromTo(".hero-top-box",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          "-=0.6"
        );

        tl.fromTo(".hero-bottom-box",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          "-=0.6"
        );

        tl.fromTo(".hero-bottom-stats > div",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" },
          "-=0.4"
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} className="relative min-h-[100vh] lg:min-h-[calc(100vh-140px)] pt-32 pb-24 lg:pt-40 lg:pb-0 bg-brand-white overflow-hidden">
      <Container className="relative h-full flex flex-col justify-start lg:justify-center">

        <div ref={heroRef} className="relative w-full max-w-6xl mx-auto lg:mt-16">

          {/* Top Start Text Box (Logical) */}
          <div className="hero-top-box lg:absolute lg:top-0 lg:start-0 lg:-translate-y-1/2 bg-brand-white z-10 lg:pe-12 lg:ps-4 py-4 mb-6 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-7xl font-extrabold text-brand-black leading-tight">
              {content.titleTop}
            </h1>
          </div>

          {/* The Central Image */}
          <div className="hero-image w-full lg:w-[90%] xl:w-[85%] mx-auto aspect-[4/3] lg:aspect-[16/9] xl:aspect-[21/9] relative z-0">
            <Image
              src="/images/hero_agency.jpg"
              alt="Creative Agency Studio"
              fill
              priority
              className="object-cover grayscale opacity-90"
              sizes="(max-width: 1024px) 100vw, 85vw"
            />
          </div>

          {/* Bottom End Text Box (Logical) */}
          <div className="hero-bottom-box lg:absolute lg:bottom-0 lg:end-0 lg:translate-y-1/2 bg-brand-white z-10 lg:ps-12 lg:pe-4 py-4 mt-8 lg:mt-0 flex justify-start">
            <div className="flex items-center gap-4 lg:gap-6">
              <h1 className="text-5xl lg:text-5xl xl:text-7xl font-extrabold text-brand-black leading-tight">
                {content.titleBottom}
              </h1>
              <div className="w-16 lg:w-24 xl:w-32 h-[2px] bg-brand-orange" />
            </div>
          </div>

        </div>

        {/* Bottom Stats and Info Row */}
        <div className="hero-bottom-stats w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between mt-24 lg:mt-32 gap-12 lg:gap-8">

          {/* Stats */}
          <div className="flex items-center gap-8 lg:gap-12">
            <div>
              <div className="text-3xl lg:text-4xl font-black text-brand-black mb-1">{content.stats.stat1Value}</div>
              <div className="text-sm text-brand-gray">{content.stats.stat1Label}</div>
            </div>
            <div className="w-[1px] h-12 bg-brand-black/20" />
            <div>
              <div className="text-3xl lg:text-4xl font-black text-brand-black mb-1">{content.stats.stat2Value}</div>
              <div className="text-sm text-brand-gray">{content.stats.stat2Label}</div>
            </div>
          </div>

          {/* Circle Button / Graphic */}
          <MagneticButton
            className="flex items-center group relative w-48 h-16 cursor-none"
            role="button"
            data-cursor="button"
          >
            <div className="absolute end-0 w-16 h-16 rounded-full border border-brand-black/20 flex items-center justify-center group-hover:border-brand-orange transition-colors duration-300">
              <span className="text-brand-orange font-bold text-xl mt-2">*</span>
            </div>
            <span className="font-bold text-brand-orange text-sm uppercase tracking-widest relative z-10 me-12 group-hover:me-14 transition-all duration-300 pointer-events-none">
              {content.cta}
            </span>
          </MagneticButton>

          {/* Paragraph */}
          <div className="max-w-md text-sm text-brand-gray leading-relaxed text-center lg:text-start">
            {content.description}
          </div>

        </div>

      </Container>
    </Section>
  );
};
