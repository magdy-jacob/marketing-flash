"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { WorkProject, Locale } from "@/data/types";
import { ArrowUpRight } from "lucide-react";

interface RelatedProjectsSectionProps {
  currentProjectSlug: string;
  allProjects: WorkProject[];
  lang: Locale;
}

export const RelatedProjectsSection = ({ currentProjectSlug, allProjects, lang }: RelatedProjectsSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  
  const relatedProjects = allProjects
    .filter(p => p.slug !== currentProjectSlug)
    .slice(0, 2);

  useGsap((gsap) => {
    if (!sectionRef.current || relatedProjects.length === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
    
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });
      
      tl.fromTo(".related-heading",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );

      const cards = gsap.utils.toArray<HTMLElement>(".related-card");
      cards.forEach((card, index) => {
        tl.fromTo(card,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          "-=0.6"
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [relatedProjects]);

  if (relatedProjects.length === 0) return null;

  return (
    <Section ref={sectionRef} className="py-24 lg:py-32 bg-brand-white">
      <Container>
        <div className="flex flex-col gap-12 lg:gap-20">
          
          <div className="related-heading flex justify-between items-end">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-black leading-tight">
              {lang === 'ar' ? 'مشاريع ممكن تعجبك.' : 'Projects you might like.'}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {relatedProjects.map((project, idx) => (
              <div 
                key={project.slug} 
                className="related-card group flex flex-col gap-6"
              >
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-brand-black/5">
                  <Link href={`/${lang}/work/${project.slug}`} className="block w-full h-full">
                    {project.image ? (
                      <Image 
                        src={project.image} 
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-soft-gray flex items-center justify-center text-brand-gray/50 text-sm">
                        No image
                      </div>
                    )}
                  </Link>
                </div>
                
                <div className="flex flex-col flex-1">
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-2">
                        {project.category}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black text-brand-black group-hover:text-brand-orange transition-colors duration-300">
                        <Link href={`/${lang}/work/${project.slug}`}>
                          {project.title}
                        </Link>
                      </h3>
                    </div>
                  </div>
                  
                  <Link 
                    href={`/${lang}/work/${project.slug}`}
                    className="inline-flex items-center gap-2 mt-auto pt-4 text-sm font-bold text-brand-black hover:text-brand-orange transition-colors"
                  >
                    {lang === 'ar' ? 'شوف المشروع' : 'View Project'}
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </Container>
    </Section>
  );
};
