"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { WorkContent } from "@/data/types";
import { ArrowUpRight } from "lucide-react";
import { useParams } from "next/navigation";

interface SelectedWorkSectionProps {
  content: WorkContent["selectedWork"];
}

export const SelectedWorkSection = ({ content }: SelectedWorkSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const params = useParams();
  const lang = params?.lang || "ar";

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    // Heading animation
    gsap.fromTo(".selected-work-heading",
      { opacity: 0, y: 30 },
      {
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".selected-work-heading",
          start: "top 80%",
        }
      }
    );

    // Project animations
    const projects = gsap.utils.toArray<HTMLElement>(".project-row");
    
    projects.forEach((project, index) => {
      const imageWrapper = project.querySelector(".project-image-wrapper");
      const textContent = project.querySelector(".project-text-content");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: project,
          start: "top 75%",
        }
      });

      // We animate the image first, then text, mimicking an editorial reveal
      if (imageWrapper) {
        tl.fromTo(imageWrapper,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
        );
      }

      if (textContent) {
        // Child elements stagger inside the text block
        const textElements = textContent.children;
        tl.fromTo(textElements,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" },
          "-=0.6"
        );
      }
    });

  }, []);

  return (
    <Section ref={sectionRef} className="bg-brand-black-section py-24 lg:py-48 overflow-hidden" noContainer>
      <Container className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 className="selected-work-heading text-4xl md:text-5xl lg:text-7xl font-black text-brand-white mb-24 lg:mb-30 text-center max-w-4xl leading-[1.8] tracking-tight">
          {content.headingLine1}{" "}
          <span className="text-brand-orange">{content.headingLine2}</span>
        </h2>

        {/* Projects List */}
        <div className="w-full flex flex-col gap-24 lg:gap-40">
          {content.projects.map((project, index) => {
            // Determine if the layout should be reversed (Text Left, Image Right) on Desktop
            // index 0: normal
            // index 1: reversed
            // index 2: normal
            const isReversed = index % 2 !== 0;

            return (
              <div 
                key={project.number} 
                className={`project-row flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
              >
                
                {/* Image Section (50-60%) */}
                <div className="project-image-wrapper w-full lg:w-[55%]">
                  <div 
                    className="w-full h-full relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-[16/10] group cursor-pointer animate-float shadow-xl shadow-brand-black/20"
                    style={{ animationDelay: `${index * 1.8}s` }}
                  >
                    <Link href={`/${lang}/work/${project.slug}`} className="block w-full h-full relative">
                      <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/5 transition-colors duration-500 z-10" />
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 55vw"
                      />
                    </Link>
                  </div>
                </div>

                {/* Text Content Section (40-50%) */}
                <div className="project-text-content w-full lg:w-[45%] flex flex-col group">
                  
                  {/* Number (Very subtle background element or top label) */}
                  <div className="text-6xl lg:text-8xl font-black text-brand-orange-light/10 mb-4 select-none leading-none tracking-tighter" dir="ltr">
                    {project.number}
                  </div>

                  {/* Category */}
                  <span className="text-sm font-bold text-brand-orange-light uppercase tracking-wider mb-4 transition-colors duration-300 group-hover:text-brand-orange-light/80">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-3xl lg:text-5xl font-black text-brand-white mb-6 leading-[1.2] tracking-tight">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-lg text-brand-gray/80 leading-relaxed mb-8 font-medium">
                    {project.description}
                  </p>

                  {/* Metadata (Services & Result) */}
                  <div className="flex flex-col sm:flex-row gap-8 mb-10 pb-10 border-b border-brand-black/5">
                    {project.services && project.services.length > 0 && (
                      <div className="flex-1">
                        <span className="block text-xs font-bold text-brand-gray/50 uppercase tracking-wider mb-2">Services</span>
                        <ul className="flex flex-wrap gap-x-3 gap-y-2">
                          {project.services.map((service, idx) => (
                            <li key={idx} className="text-sm font-semibold text-brand-white">
                              {service}{idx < project.services.length - 1 ? "،" : ""}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.result && (
                      <div className="sm:w-32 shrink-0">
                        <span className="block text-xs font-bold text-brand-gray/50 uppercase tracking-wider mb-2">Result</span>
                        <span className="text-2xl font-black text-brand-orange-light" dir="ltr">
                          {project.result}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* CTA */}
                  <div>
                    <Link 
                      href={`/${lang}/work/${project.slug}`} 
                      className="inline-flex items-center gap-2 text-lg font-bold text-brand-white group/cta transition-colors hover:text-brand-orange"
                    >
                      {project.ctaText}
                      <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover/cta:translate-x-1 ltr:group-hover/cta:translate-x-1 rtl:group-hover/cta:-translate-x-1 group-hover/cta:-translate-y-1" />
                    </Link>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </Container>
    </Section>
  );
};
