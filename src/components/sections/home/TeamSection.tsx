"use client";

import Image from "next/image";
import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";

import { HomeContentData } from "@/data/types";

interface TeamSectionProps {
  content: HomeContentData["team"];
}

export const TeamSection = ({ content }: TeamSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "top 10%",
          scrub: 1,
        }
      });

      // 1. Heading Reveal
      tl.fromTo(".team-heading", { opacity: 0, y: 30 }, { opacity: 1, y: 0 });
      tl.fromTo(".team-subtitle", { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, "<0.1");

      // 2. Team Portraits Reveal (Mask shrinking upwards to reveal image)
      tl.fromTo(".team-img-mask", 
        { scaleY: 1 }, 
        { scaleY: 0, stagger: 0.1, duration: 1.5, ease: "power2.inOut", transformOrigin: "top" }, 
        "<0.2"
      );

      // 3. Team Labels Reveal
      tl.fromTo(".team-label", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, stagger: 0.1 }, 
        "<0.5"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section className="py-32 lg:py-64 overflow-hidden">
      <Container>
        <div ref={sectionRef} className="relative w-full max-w-7xl mx-auto flex flex-col">
          
          {/* Header Area */}
          <div className="flex flex-col items-start w-full mb-16 lg:mb-32">
            <h2 className="team-heading text-[3rem] sm:text-[4rem] lg:text-[5rem] font-extrabold text-brand-black leading-[1.1] tracking-tight max-w-2xl text-start">
              {content.headlineMain}
            </h2>
            <p className="team-subtitle text-sm lg:text-base text-brand-gray mt-6 max-w-xs text-start">
              {content.headlineSub}
            </p>
          </div>

          {/* Editorial Grid */}
          <div className="grid grid-cols-12 gap-y-16 gap-x-6 lg:gap-x-8 w-full relative">
            
            {/* 01: Sara (Top Left) */}
            {content.members[0] && (
            <div className={`team-member flex flex-col group col-span-12 md:col-span-6 lg:col-start-8 lg:col-span-5 lg:-mt-12`}>
              <div className="relative w-full aspect-[3/4] overflow-hidden mb-6 rounded-[2px]">
                <div className="team-img-mask absolute inset-0 bg-brand-white z-10" />
                {content.members[0].image ? (
                  <Image src={content.members[0].image} alt={content.members[0].name} fill className="object-cover grayscale group-hover:scale-105 transition-transform duration-[2s] ease-out origin-center" />
                ) : (
                  <div className="w-full h-full bg-soft-gray" />
                )}
              </div>
              <div className="team-label flex flex-col">
                <h3 className="text-xl lg:text-2xl font-medium text-brand-black mb-1">{content.members[0].name}</h3>
                <span className="text-[0.65rem] tracking-[0.2em] text-brand-orange uppercase font-bold">{content.members[0].role}</span>
              </div>
            </div>
            )}

            {/* 02: Mohamed (Top Right) */}
            {content.members[1] && (
            <div className={`team-member flex flex-col group col-span-12 md:col-span-6 lg:col-start-1 lg:col-span-4 lg:mt-32`}>
              <div className="relative w-full aspect-[3/4] overflow-hidden mb-6 rounded-[2px]">
                <div className="team-img-mask absolute inset-0 bg-brand-white z-10" />
                {content.members[1].image ? (
                  <Image src={content.members[1].image} alt={content.members[1].name} fill className="object-cover grayscale group-hover:scale-105 transition-transform duration-[2s] ease-out origin-center" />
                ) : (
                  <div className="w-full h-full bg-soft-gray" />
                )}
              </div>
              <div className="team-label flex flex-col">
                <h3 className="text-xl lg:text-2xl font-medium text-brand-black mb-1">{content.members[1].name}</h3>
                <span className="text-[0.65rem] tracking-[0.2em] text-brand-orange uppercase font-bold">{content.members[1].role}</span>
              </div>
            </div>
            )}

            {/* 05: Ahmed (Middle Right) */}
            {content.members[2] && (
            <div className={`team-member flex flex-col group col-span-6 md:col-span-4 lg:col-start-2 lg:col-span-3 lg:mt-48`}>
              <div className="relative w-full aspect-[3/4] overflow-hidden mb-5 rounded-[2px]">
                <div className="team-img-mask absolute inset-0 bg-brand-white z-10" />
                {content.members[2].image ? (
                  <Image src={content.members[2].image} alt={content.members[2].name} fill className="object-cover grayscale group-hover:scale-105 transition-transform duration-[2s] ease-out origin-center" />
                ) : (
                  <div className="w-full h-full bg-soft-gray" />
                )}
              </div>
              <div className="team-label flex flex-col">
                <h3 className="text-lg lg:text-xl font-medium text-brand-black mb-1">{content.members[2].name}</h3>
                <span className="text-[0.6rem] tracking-[0.2em] text-brand-orange uppercase font-bold">{content.members[2].role}</span>
              </div>
            </div>
            )}

            {/* 04: Nour (Middle Center) */}
            {content.members[3] && (
            <div className={`team-member flex flex-col group col-span-6 md:col-span-4 lg:col-start-6 lg:col-span-3 lg:mt-24`}>
              <div className="relative w-full aspect-[4/5] overflow-hidden mb-5 rounded-[2px]">
                <div className="team-img-mask absolute inset-0 bg-brand-white z-10" />
                {content.members[3].image ? (
                  <Image src={content.members[3].image} alt={content.members[3].name} fill className="object-cover grayscale group-hover:scale-105 transition-transform duration-[2s] ease-out origin-center" />
                ) : (
                  <div className="w-full h-full bg-soft-gray" />
                )}
              </div>
              <div className="team-label flex flex-col">
                <h3 className="text-lg lg:text-xl font-medium text-brand-black mb-1">{content.members[3].name}</h3>
                <span className="text-[0.6rem] tracking-[0.2em] text-brand-orange uppercase font-bold">{content.members[3].role}</span>
              </div>
            </div>
            )}

            {/* 03: Karim (Middle Left) */}
            {content.members[4] && (
            <div className={`team-member flex flex-col group col-span-6 md:col-span-4 lg:col-start-10 lg:col-span-2 lg:mt-64`}>
              <div className="relative w-full aspect-[3/4] overflow-hidden mb-5 rounded-[2px]">
                <div className="team-img-mask absolute inset-0 bg-brand-white z-10" />
                {content.members[4].image ? (
                  <Image src={content.members[4].image} alt={content.members[4].name} fill className="object-cover grayscale group-hover:scale-105 transition-transform duration-[2s] ease-out origin-center" />
                ) : (
                  <div className="w-full h-full bg-soft-gray" />
                )}
              </div>
              <div className="team-label flex flex-col">
                <h3 className="text-base lg:text-lg font-medium text-brand-black mb-1">{content.members[4].name}</h3>
                <span className="text-[0.55rem] tracking-[0.2em] text-brand-orange uppercase font-bold">{content.members[4].role}</span>
              </div>
            </div>
            )}

            {/* 06: Mariam (Bottom Center) */}
            {content.members[5] && (
            <div className={`team-member flex flex-col group col-span-12 md:col-span-6 md:col-start-4 lg:col-start-5 lg:col-span-4 lg:mt-40 flex flex-col items-center text-center`}>
              <div className="relative w-full lg:w-[70%] mx-auto aspect-[3/4] overflow-hidden mb-6 rounded-[2px]">
                <div className="team-img-mask absolute inset-0 bg-brand-white z-10" />
                {content.members[5].image ? (
                  <Image src={content.members[5].image} alt={content.members[5].name} fill className="object-cover grayscale group-hover:scale-105 transition-transform duration-[2s] ease-out origin-center" />
                ) : (
                  <div className="w-full h-full bg-soft-gray" />
                )}
              </div>
              <div className="team-label flex flex-col items-center">
                <h3 className="text-lg lg:text-xl font-medium text-brand-black mb-1">{content.members[5].name}</h3>
                <span className="text-[0.6rem] tracking-[0.2em] text-brand-orange uppercase font-bold">{content.members[5].role}</span>
              </div>
            </div>
            )}

          </div>

        </div>
      </Container>
    </Section>
  );
};
