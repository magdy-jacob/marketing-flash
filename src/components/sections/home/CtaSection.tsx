"use client";

import { useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { HomeContentData } from "@/data/types";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface CtaSectionProps {
  content: {
    headlineLine1: string;
    headlineLine2: string;
    buttonText: string;
  };
  href?: string;
}

export const CtaSection = ({ content, href }: CtaSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const lang = params?.lang || "ar";

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 40%",
          scrub: 1,
        }
      });

      tl.fromTo(".cta-bg", 
        { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" }, 
        { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", ease: "power2.inOut", duration: 1.5 }
      );
      
      tl.fromTo(".cta-headline", 
        { opacity: 0, y: 40 }, 
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, 
        "<0.5"
      );

      tl.fromTo(".cta-btn", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 
        "<0.3"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} noContainer className="relative bg-brand-white overflow-hidden w-full" data-cursor-bg="orange">
      {/* Background layer animated via GSAP clip-path */}
      <div className="cta-bg absolute inset-0 bg-brand-orange z-0 origin-bottom" />
      
      <Container className="relative z-10">
        <div className="w-full flex flex-col items-center justify-center text-center py-32 lg:py-48">
          
          <h2 className="cta-headline flex flex-col text-[3rem] sm:text-[5rem] lg:text-[7rem] font-black text-brand-white leading-[1.1] tracking-tight mb-12 lg:mb-16">
            <span>{content?.headlineLine1}</span>
            <span>{content?.headlineLine2}</span>
          </h2>
          <MagneticButton className="cta-btn inline-block cursor-none">
            <Link 
              href={href || `/${lang}/contact`} 
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-center gap-4 bg-brand-black-section text-brand-white px-10 py-4 lg:py-5 rounded-sm hover:bg-brand-black-blue transition-colors duration-300 cursor-none"
            >
              <button className="text-base lg:text-lg font-bold tracking-wide">
                {content?.buttonText}
              </button>
            </Link>
          </MagneticButton>

        </div>
      </Container>
    </Section>
  );
};
