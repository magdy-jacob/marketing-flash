"use client";

import { useState, useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { ContactContentData } from "@/data/types";
import { useGsap } from "@/hooks/useGsap";
import { Plus, Minus } from "lucide-react";

interface FaqSectionProps {
  content: ContactContentData["faq"];
  lang: "ar" | "en";
}

export const FaqSection = ({ content, lang }: FaqSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });

      tl.fromTo(".faq-header",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );

      tl.fromTo(".faq-item",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" },
        "-=0.4"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef} className="py-24 lg:py-32 bg-brand-white w-full" noContainer>
      <Container>
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          <div className="faq-header text-center mb-16 lg:mb-24 w-full">
            <div className="inline-block px-4 py-2 bg-brand-white text-brand-orange text-xs md:text-sm font-bold tracking-wider uppercase rounded-full mb-6">
              {content.chapterLabel}
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-black tracking-tight leading-tight">
              {content.title}
            </h2>
          </div>

          <div className="w-full flex flex-col border-t border-gray-dark">
            {content.questions.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className="faq-item border-b border-gray-dark group"
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full py-8 flex items-center justify-between text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-brand-white rounded-sm transition-colors"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className={`text-[17px] md:text-xl lg:text-[26px] font-bold transition-colors duration-300 pe-6 lg:pe-12 ${isOpen ? "text-brand-orange" : "text-brand-black group-hover:text-brand-orange"}`}>
                      {faq.q}
                    </span>
                    <div className={`shrink-0 flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${isOpen ? "bg-brand-orange text-white" : "bg-brand-white border border-gray-dark text-brand-black group-hover:border-brand-orange group-hover:text-brand-orange"}`}>
                      <div className={`transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}>
                        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                      </div>
                    </div>
                  </button>
                  
                  <div 
                    id={`faq-answer-${index}`}
                    className={`grid transition-all duration-500 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100 pb-8" : "grid-rows-[0fr] opacity-0 pb-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-base lg:text-lg text-gray-600 leading-relaxed max-w-3xl pt-2">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
        </div>
      </Container>
    </Section>
  );
};
