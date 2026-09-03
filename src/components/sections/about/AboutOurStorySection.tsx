"use client";

import Image from "next/image";
import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { AboutContentData } from "@/data/types";

interface AboutOurStorySectionProps {
  content: AboutContentData["ourStory"];
}

export const AboutOurStorySection = ({ content }: AboutOurStorySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Text elements reveal
      gsap.fromTo(".ourstory-text-line",
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          stagger: 0.1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 70%",
          }
        }
      );

      // Images diagonal mask reveal
      gsap.fromTo(".ourstory-image",
        { 
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          scale: 1.1,
        },
        { 
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          scale: 1,
          duration: 1.5, 
          stagger: 0.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: imagesRef.current,
            start: "top 70%",
          }
        }
      );

      // Overlapping orange statement reveal
      gsap.fromTo(".ourstory-overlap-text",
        { opacity: 0, x: 30 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 1,
          delay: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: imagesRef.current,
            start: "top 70%",
          }
        }
      );

      // Brand Idea graphic reveal
      gsap.fromTo(".brand-idea-element",
        { opacity: 0, y: 15 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.15,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: ".brand-idea-container",
            start: "top 80%",
          }
        }
      );

      // Final transition element
      gsap.fromTo(transitionRef.current,
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: transitionRef.current,
            start: "top 85%",
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="our-story" ref={sectionRef} className="relative py-24 lg:py-40 bg-brand-white overflow-hidden">
      
      

      <Container className="relative z-10 w-full h-full">
        
        
        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-8">
          
          {/* Right Side (DOM first): Typography */}
          <div ref={textRef} className="w-full lg:w-[45%] flex flex-col pt-8 lg:pt-16 xl:pt-24 order-2 lg:order-1 relative z-20">
            
            

            <h2 className="ourstory-text-line text-5xl md:text-6xl lg:text-7xl font-black text-brand-black mb-12 tracking-tight">
              {content.title}
            </h2>

            <div className="space-y-6 lg:space-y-8 text-base lg:text-lg text-brand-gray font-medium leading-relaxed max-w-md">
              <p className="ourstory-text-line text-brand-black whitespace-pre-line">
                {content.paragraph1}
              </p>
              
              <p className="ourstory-text-line whitespace-pre-line border-s-2 border-brand-orange/30 ps-4">
                {content.paragraph2}
              </p>
              
              <p className="ourstory-text-line font-bold text-brand-orange">
                {content.paragraph3}
              </p>
              
              <p className="ourstory-text-line whitespace-pre-line">
                {content.paragraph4}
              </p>
            </div>

            {/* Brand Idea Graphic */}
            <div className="brand-idea-container mt-20 lg:mt-32 max-w-sm bg-gray-100 p-8 lg:p-12 border border-brand-black/5 relative">
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-brand-orange -mt-1 -mr-1" />
              
              <div className="flex flex-col items-center justify-center text-center gap-4">
                <span className="brand-idea-element text-xl lg:text-2xl font-black text-brand-gray">
                  {content.brandValue}
                </span>
                
                <span className="brand-idea-element text-3xl font-black text-brand-black font-sans leading-none">
                  ≠
                </span>
                
                <span className="brand-idea-element text-xl lg:text-2xl font-black text-brand-gray">
                  {content.brandAppearance}
                </span>
                
                <div className="brand-idea-element w-full h-[1px] bg-brand-black/10 my-2" />
                
                <span className="brand-idea-element text-2xl lg:text-3xl font-black text-brand-orange mt-2">
                  {content.weCloseGap}
                </span>
              </div>
            </div>

          </div>

          {/* Left Side (DOM second): Imagery */}
          <div ref={imagesRef} className="w-full lg:w-[50%] relative order-1 lg:order-2 flex flex-col">
            
            {/* Short Orange Statement (Overlapping boundary) */}
            <div className="ourstory-overlap-text relative mb-6 md:absolute md:top-8 lg:top-24 md:-right-4 lg:-right-24 bg-brand-orange text-brand-white font-bold text-md lg:text-2xl mx-auto md:mx-0 text-center md:text-start p-4 lg:p-8 shadow-2xl z-30 max-w-[80%] md:max-w-[280px] lg:max-w-[320px] leading-snug self-start md:self-auto">
              {content.subtitle}
              {/* Subtle geometric detail */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-black/20" />
            </div>

            {/* Main large visual */}
            <div className="ourstory-image relative w-full aspect-[4/3] lg:aspect-[4/5] xl:aspect-square bg-brand-black/5 overflow-hidden shadow-2xl">
              <Image
                src="/images/about_our_story_main.jpg"
                alt="Creative Collaboration"
                fill
                className="object-cover grayscale"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-brand-black/10 mix-blend-multiply pointer-events-none" />
            </div>

            {/* Secondary overlapping visual */}
            <div className="ourstory-image absolute -bottom-12 lg:-bottom-24 -left-4 lg:-left-16 w-[60%] lg:w-[65%] aspect-[4/3] bg-brand-black/10 border-4 lg:border-8 border-brand-white overflow-hidden shadow-xl z-20 hidden md:block">
              <Image
                src="/images/about_our_story_secondary.jpg"
                alt="Creative Sketches"
                fill
                className="object-cover grayscale contrast-125"
                sizes="(max-width: 1024px) 60vw, 30vw"
              />
            </div>

          </div>

        </div>

        {/* Transition to next chapter */}
        <div ref={transitionRef} className="mt-32 lg:mt-48 w-full flex flex-col items-center justify-center text-center">
          <p className="text-lg lg:text-2xl font-bold text-brand-orange whitespace-pre-line leading-relaxed mb-8">
            {content.transitionPhrase}
          </p>
          
          <div className="w-[1px] h-24 lg:h-32 bg-brand-orange/40 relative">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-brand-orange" />
          </div>
        </div>

      </Container>
    </Section>
  );
};
