"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useGsap } from "@/hooks/useGsap";
import { WorkContentData } from "@/data/types";

interface WorkBrandSystemSectionProps {
  content: WorkContentData["brandSystem"];
}

export const WorkBrandSystemSection = ({ content }: WorkBrandSystemSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopContainerRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });

      // 1. Main heading fades in and moves upward slightly.
      tl.fromTo(".system-heading",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      );

      // 2. Central orange circle fades in + slight scale from 0.96 -> 1.
      tl.fromTo(".system-center-node",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.2)" },
        "-=0.4"
      );

      // 3. Connecting lines reveal progressively.
      tl.fromTo(".system-line",
        { strokeDasharray: "1000", strokeDashoffset: "1000" },
        { strokeDashoffset: "0", duration: 1, ease: "power2.inOut" },
        "-=0.4"
      );
      
      tl.fromTo(".system-line-mobile",
        { scaleY: 0 },
        { scaleY: 1, duration: 1, ease: "power2.inOut" },
        "-=1"
      );

      // 4. Outer circles appear one by one with a subtle stagger.
      tl.fromTo(".system-outer-node",
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15, ease: "power2.out" },
        "-=0.6"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Order of outer nodes for desktop layout
  // 0: Identity (Top Right / LTR Right, RTL Left)
  // 1: Strategy (Top Left / LTR Left, RTL Right)
  // 2: Content (Bottom Right / LTR Right, RTL Left)
  // 3: Performance (Bottom Left / LTR Left, RTL Right)

  return (
    <Section ref={sectionRef} className="bg-white py-24 lg:py-40 overflow-hidden" noContainer>
      <Container className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Headline */}
        <h2 className="system-heading text-4xl md:text-5xl lg:text-6xl font-black text-brand-black-section mb-20 lg:mb-32 text-center max-w-3xl leading-tight">
          {content.heading}
        </h2>

        {/* Desktop Layout */}
        <div ref={desktopContainerRef} className="hidden lg:block relative w-[800px] h-[600px] mx-auto">
          
          {/* SVG Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 800 600">
            {/* Top Left (1) to Center */}
            <line x1="200" y1="120" x2="400" y2="300" className="system-line stroke-brand-orange/40 stroke-[1.5px]" />
            {/* Top Right (0) to Center */}
            <line x1="600" y1="120" x2="400" y2="300" className="system-line stroke-brand-orange/40 stroke-[1.5px]" />
            {/* Bottom Left (3) to Center */}
            <line x1="200" y1="480" x2="400" y2="300" className="system-line stroke-brand-orange/40 stroke-[1.5px]" />
            {/* Bottom Right (2) to Center */}
            <line x1="600" y1="480" x2="400" y2="300" className="system-line stroke-brand-orange/40 stroke-[1.5px]" />
          </svg>

          {/* Central Node */}
          <div className="system-center-node absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="w-56 h-56 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-2xl shadow-brand-orange/20 border-8 border-white">
              <h3 className="text-4xl font-black">{content.centerLabel}</h3>
            </div>
          </div>

          {/* Top Left Node (Strategy / index 1) */}
          <div className="system-outer-node absolute top-0 ltr:left-0 rtl:right-0 z-10 group cursor-default">
            <DesktopNodeCard node={content.nodes[1]} />
          </div>

          {/* Top Right Node (Identity / index 0) */}
          <div className="system-outer-node absolute top-0 ltr:right-0 rtl:left-0 z-10 group cursor-default">
            <DesktopNodeCard node={content.nodes[0]} />
          </div>

          {/* Bottom Left Node (Performance / index 3) */}
          <div className="system-outer-node absolute bottom-0 ltr:left-0 rtl:right-0 z-10 group cursor-default">
            <DesktopNodeCard node={content.nodes[3]} />
          </div>

          {/* Bottom Right Node (Content / index 2) */}
          <div className="system-outer-node absolute bottom-0 ltr:right-0 rtl:left-0 z-10 group cursor-default">
            <DesktopNodeCard node={content.nodes[2]} />
          </div>

        </div>

        {/* Mobile / Tablet Layout */}
        <div className="flex flex-col lg:hidden relative w-full items-center gap-12">
          
          {/* Vertical Connecting Line */}
          <div className="system-line-mobile absolute top-24 bottom-24 left-1/2 w-[2px] bg-brand-orange/20 -translate-x-1/2 z-0 origin-top" />

          {/* Central Node */}
          <div className="system-center-node z-10 mb-4">
            <div className="w-48 h-48 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-xl shadow-brand-orange/20 border-4 border-white">
              <h3 className="text-3xl font-black">{content.centerLabel}</h3>
            </div>
          </div>

          {/* Outer Nodes */}
          {/* We display them in logical order: 1, 0, 2, 3 or whatever makes sense.
              Let's map them all in order 0, 1, 2, 3 */}
          {content.nodes.map((node, idx) => (
            <div key={idx} className="system-outer-node z-10 w-full max-w-[280px]">
              <div className="bg-brand-white border-2 border-white rounded-[2rem] p-6 flex flex-col items-center text-center shadow-sm">
                <span className="text-3xl font-black text-brand-gray/40 mb-2 select-none tracking-tighter" dir="ltr">{node.number}</span>
                <h4 className="text-xl font-bold text-brand-black-section mb-2">{node.title}</h4>
                {node.description && (
                  <p className="text-sm font-medium text-brand-gray/80">{node.description}</p>
                )}
              </div>
            </div>
          ))}

        </div>

      </Container>
    </Section>
  );
};

// Helper component for Desktop Node Card
const DesktopNodeCard = ({ node }: { node: WorkContentData["brandSystem"]["nodes"][0] }) => (
  <div className="w-56 h-56 rounded-full bg-white border border-brand-black/10 flex flex-col items-center justify-center text-center p-6 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-brand-orange/30 group-hover:shadow-lg group-hover:shadow-brand-orange/5 relative">
    <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-brand-orange/20 transition-colors duration-300 pointer-events-none" />
    <span className="text-4xl font-black text-brand-gray/40 mb-2 select-none tracking-tighter transition-colors duration-300 group-hover:text-brand-orange/20" dir="ltr">
      {node.number}
    </span>
    <h4 className="text-2xl font-bold text-brand-black-section mb-2 transition-colors duration-300 group-hover:text-brand-orange">
      {node.title}
    </h4>
    {node.description && (
      <p className="text-sm font-medium text-brand-gray/80 leading-relaxed">
        {node.description}
      </p>
    )}
  </div>
);
