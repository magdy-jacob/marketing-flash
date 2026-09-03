"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { WorkContentData } from "@/data/types";
import { ArrowUpRight } from "lucide-react";
import { useParams } from "next/navigation";

interface SelectedWorkSectionProps {
  content: WorkContentData["selectedWork"];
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
    <Section ref={sectionRef} id="selected-work" className="bg-brand-black-section py-24 lg:py-48 overflow-hidden" noContainer>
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
                key={project.slug || index} 
                className={`project-row flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
              >
                
                {/* Image Section (50-60%) */}
                <div className="project-image-wrapper w-full lg:w-[55%]">
                  <div 
                    className="w-full h-full relative rounded-2xl animate-float shadow-xl shadow-brand-black/20"
                    style={{ animationDelay: `${index * 1.8}s` }}
                  >
                    <Link 
                      href={`/${lang}/work/${project.slug}`} 
                      className="block w-full h-full relative group overflow-hidden rounded-2xl aspect-[4/3] lg:aspect-[16/10] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange"
                      aria-label={`${project.ctaText}: ${project.title}`}
                      data-cursor="project"
                    >
                      <div className="absolute inset-0 bg-brand-black/10 group-hover:bg-brand-black/30 transition-colors duration-500 z-10" />
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          sizes="(max-width: 1024px) 100vw, 55vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-soft-gray flex items-center justify-center">
                          <span className="text-brand-gray/50 font-medium">No image available</span>
                        </div>
                      )}
                      
                      {/* Image Overlay CTA Pill */}
                      <div className="absolute bottom-6 ltr:right-6 rtl:left-6 z-20 flex items-center gap-2 bg-brand-white text-brand-black px-5 py-2.5 md:py-3 rounded-full font-bold text-sm md:text-base shadow-xl transition-all duration-500 ease-out lg:opacity-0 lg:translate-y-4 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                        {project.ctaText}
                        <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:-translate-y-1" />
                      </div>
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
                  <h3 className="text-3xl lg:text-5xl font-black mb-6 leading-[1.2] tracking-tight">
                    <Link 
                      href={`/${lang}/work/${project.slug}`}
                      className="text-brand-white hover:text-brand-orange transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  {/* Description */}
                  <p className="text-lg text-brand-gray/80 leading-relaxed mb-8 font-medium">
                    {project.description}
                  </p>

                  {/* Metadata (Services & Result) */}
                  <div className="flex flex-col sm:flex-row gap-8 mb-5 pb-5 border-b border-brand-black/5">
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
                      className="inline-flex items-center gap-2 text-lg font-bold text-brand-orange group/cta transition-all duration-300 hover:text-brand-white border-b-2 border-brand-orange/30 hover:border-brand-orange pb-1"
                    >
                      {project.ctaText}
                      <ArrowUpRight className="w-5 h-5 text-brand-orange transition-transform duration-300 ltr:group-hover/cta:translate-x-1 rtl:group-hover/cta:-translate-x-1 group-hover/cta:-translate-y-1" />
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
