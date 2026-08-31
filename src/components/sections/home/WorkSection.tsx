"use client";

import Image from "next/image";
import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { HomeContent } from "@/data/types";

interface WorkSectionProps {
  content: HomeContent["work"];
}

export const WorkSection = ({ content }: WorkSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      
      // Project 1 Animation
      const tl1 = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-project-1",
          start: "top 80%",
          end: "top 30%",
          scrub: 1,
        }
      });
      tl1.fromTo(".work-heading", { opacity: 0, y: 30 }, { opacity: 1, y: 0 });
      tl1.fromTo(".work-p1-image", { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }, { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }, "<0.2");
      tl1.fromTo(".work-p1-info", { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, "<0.2");
      
      // Project 2 Animation
      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-project-2",
          start: "top 85%",
          end: "top 40%",
          scrub: 1,
        }
      });
      tl2.fromTo(".work-p2-image", { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }, { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" });
      tl2.fromTo(".work-p2-info", { opacity: 0, x: 50 }, { opacity: 1, x: 0 }, "<0.2");
      
      // Project 3 Animation
      const tl3 = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-project-3",
          start: "top 85%",
          end: "top 40%",
          scrub: 1,
        }
      });
      tl3.fromTo(".work-p3-image", { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }, { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" });
      tl3.fromTo(".work-p3-info", { opacity: 0, x: -50 }, { opacity: 1, x: 0 }, "<0.2");
      tl3.fromTo(".work-p3-metrics", { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.1 }, "<0.2");

      // Subtle Parallax on images
      gsap.utils.toArray<HTMLElement>('.work-parallax').forEach((img) => {
        gsap.to(img, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: img.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section className="py-32 lg:py-48 bg-brand-black-section overflow-hidden">
      <Container>
        <div ref={sectionRef} className="relative w-full max-w-7xl mx-auto flex flex-col text-brand-white">
          
          {/* ================= PROJECT 01 ================= */}
          <div className="work-project-1 flex flex-col mb-40 lg:mb-64">
            
            {/* Heading Area */}
            <div className="work-heading flex flex-col items-start w-full mb-12 lg:mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-[4.5rem] font-extrabold tracking-tight flex items-start gap-4">
                {content.headline}
                <span className="w-3 h-3 rounded-full bg-brand-orange mt-3 lg:mt-6" />
              </h2>
            </div>

            {/* Project 01 Image & Info */}
            <div className="relative w-full flex flex-col group cursor-default">
              
              <div className="work-p1-image relative w-full aspect-[4/3] lg:aspect-[21/9] overflow-hidden rounded-md z-0">
                <Image
                  src={content.projects[0]?.image || "/images/project_nova_health.jpg"}
                  alt={content.projects[0]?.title || "Project 1"}
                  fill
                  className="work-parallax object-cover grayscale group-hover:scale-105 transition-transform duration-[1.5s] ease-out origin-center scale-100"
                />
              </div>

              {/* Info Block */}
              <div className="work-p1-info relative z-10 -mt-12 lg:-mt-24 mr-4 lg:mr-16 bg-brand-black-section p-6 lg:p-10 max-w-md self-end lg:self-start rounded-tl-xl border-t border-l border-brand-gray/20">
                <div className="text-brand-orange text-xs lg:text-sm font-medium tracking-widest uppercase mb-3">
                  {content.projects[0]?.category}
                </div>
                <h3 className="text-3xl lg:text-5xl font-bold mb-4">
                  {content.projects[0]?.title}
                </h3>
              </div>

            </div>
          </div>


          {/* ================= PROJECT 02 ================= */}
          <div className="work-project-2 flex flex-col lg:flex-row items-center justify-between mb-40 lg:mb-64 gap-12 lg:gap-24 relative">
            
            {/* Image (Offset LEFT) */}
            <div className="w-full lg:w-[45%] flex justify-end lg:order-2">
              <div className="work-p2-image relative w-full max-w-md aspect-[3/4] overflow-hidden rounded-md group cursor-default">
                <Image
                  src={content.projects[1]?.image || "/images/project_ofoq.jpg"}
                  alt={content.projects[1]?.title || "Project 2"}
                  fill
                  className="work-parallax object-cover grayscale opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1.5s] ease-out origin-center scale-100"
                />
              </div>
            </div>

            {/* Info (Offset RIGHT) */}
            <div className="work-p2-info w-full lg:w-[45%] flex flex-col lg:order-1 items-start lg:pr-12">
              <div className="text-brand-orange text-xs lg:text-sm font-medium tracking-widest uppercase mb-3">
                {content.projects[1]?.category}
              </div>
              <h3 className="text-3xl lg:text-5xl font-bold mb-4">
                {content.projects[1]?.title}
              </h3>
            </div>

          </div>


          {/* ================= PROJECT 03 ================= */}
          <div className="work-project-3 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 relative">
            
            {/* Image (Offset RIGHT) */}
            <div className="w-full lg:w-[50%] lg:order-1">
              <div className="work-p3-image relative w-full aspect-[4/3] overflow-hidden rounded-md group cursor-default">
                <Image
                  src={content.projects[2]?.image || "/images/project_hodor.jpg"}
                  alt={content.projects[2]?.title || "Project 3"}
                  fill
                  className="work-parallax object-cover grayscale opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1.5s] ease-out origin-center scale-100"
                />
              </div>
            </div>

            {/* Info (Offset LEFT) */}
            <div className="work-p3-info w-full lg:w-[45%] flex flex-col lg:order-2 items-start lg:pl-12">
              <div className="text-brand-orange text-xs lg:text-sm font-medium tracking-widest uppercase mb-3">
                {content.projects[2]?.category}
              </div>
              <h3 className="text-3xl lg:text-5xl font-bold mb-4">
                {content.projects[2]?.title}
              </h3>
              
              {/* Metrics */}
              <div className="flex gap-12 border-t border-brand-gray/20 pt-8 mt-12 w-full max-w-sm">
                <div className="work-p3-metrics flex flex-col">
                  <span className="text-3xl lg:text-4xl font-black text-brand-orange mb-1">+200%</span>
                  <span className="text-xs text-brand-gray uppercase tracking-wider">Growth</span>
                </div>
                <div className="work-p3-metrics flex flex-col">
                  <span className="text-3xl lg:text-4xl font-black text-brand-orange mb-1">45%</span>
                  <span className="text-xs text-brand-gray uppercase tracking-wider">Increase</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </Container>
    </Section>
  );
};
