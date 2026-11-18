"use client";

import { useRef } from "react";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { HomeContentData } from "@/data/types";
import { useParams } from "next/navigation";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface IntroSectionProps {
  content: HomeContentData["intro"];
}

export const IntroSection = ({ content }: IntroSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const lang = params?.lang || "ar";

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 35%",
            scrub: 1,
          }
        });

        // 1. Heading fades and slides left
        tl.fromTo(".statement-heading-line",
          { opacity: 0, x: -100 },
          { opacity: 1, x: 0, stagger: 0.1 }
        );

        // 2. Supporting text fades and slides right
        tl.fromTo(".statement-subtext",
          { opacity: 0, x: 100 },
          { opacity: 1, x: 0 },
          "<"
        );

        // 3. Orange CTA appears
        tl.fromTo(".statement-cta",
          { opacity: 0 },
          { opacity: 1 },
          "<0.2"
        );
      });

      mm.add("(max-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 45%",
            scrub: 1,
          }
        });

        tl.fromTo(".statement-heading-line",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, stagger: 0.1 }
        );

        tl.fromTo(".statement-subtext",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0 },
          "<0.2"
        );

        tl.fromTo(".statement-cta",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0 },
          "<0.2"
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section className="pb-40 lg:pb-64 bg-brand-white flex items-center justify-center">
      <Container>
        <div ref={sectionRef} className="flex flex-col items-center justify-center text-center max-w-6xl mx-auto w-full">
          
          <h2 className="text-[3rem] sm:text-[4.5rem] lg:text-[5rem] xl:text-[6rem] font-extrabold text-brand-black leading-[1.1] tracking-tight flex flex-col w-full text-center">
            <span className="statement-heading-line block mb-2 lg:mb-4">
              {content.titleLine1}
            </span>
            <span className="statement-heading-line block">
              {content.titleLine2}
            </span>
          </h2>

          <p className="statement-subtext text-lg lg:text-xl text-brand-black/50 leading-relaxed max-w-lg mx-auto mb-16">
            {content.subtext}
          </p>

          <MagneticButton className="cta-btn inline-block cursor-none">
          <Link href={`/${lang}/contact`} className="statement-cta inline-block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-widest uppercase text-brand-orange hover:text-brand-orange/80 transition-colors duration-300 relative group">
            <button>
            {content.cta}
            <span className="absolute -bottom-2 left-0 right-0 h-[1px] bg-brand-orange/30 group-hover:bg-brand-orange transition-colors duration-300" />
            </button>
          </Link>
          </MagneticButton>

        </div>
      </Container>
    </Section>
  );
};
