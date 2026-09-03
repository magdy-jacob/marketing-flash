"use client";

import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { ContactContentData } from "@/data/types";
import { StepBubbleFlow } from "@/components/ui/StepBubbleFlow";
import { useGsap } from "@/hooks/useGsap";
import { trackContact, trackWhatsAppClick } from "@/lib/analytics";

interface ContactInfoSectionProps {
  content: Pick<ContactContentData, "process" | "contactInfo">;
}

export const ContactInfoSection = ({ content }: ContactInfoSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useGsap((gsap) => {
    if (!infoRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: infoRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play reverse play reverse"
        }
      });

      // Left Column
      tl.fromTo(".contact-info-heading-left",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );
      
      tl.fromTo(".social-item",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" },
        "-=0.4"
      );

      // Right Column
      tl.fromTo(".contact-info-heading-right",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.8"
      );

      tl.fromTo(".contact-detail-item",
        { opacity: 0, x: -15 },
        { opacity: 1, x: 0, duration: 0.6, stagger: 0.15, ease: "power2.out" },
        "-=0.4"
      );
      
    }, infoRef);

    return () => ctx.revert();
  }, []);

  // Simple SVG Icon helper
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "instagram":
        return (
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
        );
      case "facebook":
        return (
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
          </svg>
        );
      case "tiktok":
        return (
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
          </svg>
        );
      case "youtube":
        return (
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
          </svg>
        );
      case "email":
        return (
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
        );
      case "phone":
      case "whatsapp": // WhatsApp typically has its own icon, but phone is a safe fallback if no dedicated SVG. I will use a simple phone icon for both to maintain zero dependencies.
        return (
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
        );
      case "location":
        return (
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <Section ref={sectionRef} className="py-24 lg:py-32 bg-brand-white w-full overflow-hidden" noContainer>
      <Container>
        
        {/* PART 01 - BUBBLE STEPS */}
        <div className="mb-24 lg:mb-32">
          {content?.process?.steps && <StepBubbleFlow steps={content.process.steps} />}
        </div>

        {/* PART 02 - CONTACT INFO */}
        <div ref={infoRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 pt-16 lg:pt-24 max-w-6xl mx-auto">
          
          {/* RIGHT: CONTACT DETAILS */}
          <div className="flex flex-col lg:pl-12 lg:border-l border-brand-orange ltr:lg:order-last rtl:lg:order-first">
            <div className="contact-info-heading-right mb-10">
              <h3 className="text-3xl lg:text-4xl font-black text-brand-black mb-4 tracking-tight">
                {content?.contactInfo?.rightHeading}
              </h3>
              <p className="text-lg lg:text-xl text-gray-600 font-medium">
                {content?.contactInfo?.rightSubheading}
              </p>
            </div>
            
            <div className="flex flex-col gap-6 lg:gap-8">
              {content?.contactInfo?.details?.map((detail, idx) => (
                <a 
                  key={idx}
                  href={detail.url}
                  target={detail.icon === "whatsapp" ? "_blank" : undefined}
                  rel={detail.icon === "whatsapp" ? "noopener noreferrer" : undefined}
                  onClick={() => {
                    const lang = typeof window !== "undefined" && window.location.pathname.startsWith("/en") ? "en" : "ar";
                    if (detail.icon === "whatsapp") {
                      trackWhatsAppClick("contact_page", lang);
                    } else if (detail.icon === "phone" || detail.icon === "email") {
                      trackContact(detail.icon, "contact_page", lang);
                    }
                  }}
                  className="contact-detail-item group flex items-start gap-6 p-4 -ml-4 rounded-[4px] hover:bg-brand-white transition-colors duration-300"
                >
                  <div className="w-12 h-12 shrink-0 bg-white border border-gray-dark rounded-full flex items-center justify-center text-brand-black group-hover:border-brand-orange group-hover:text-brand-orange transition-colors duration-300">
                    {getIcon(detail.icon)}
                  </div>
                  <div className="flex flex-col justify-center py-1">
                    <span className="text-sm md:text-base font-bold text-brand-gray mb-1 uppercase tracking-wider">
                      {detail.label}
                    </span>
                    <span className="text-md md:text-lg lg:text-2xl font-black text-brand-black" dir="ltr">
                      {detail.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* LEFT: SOCIAL MEDIA */}
          <div className="flex flex-col ltr:lg:order-first rtl:lg:order-last">
            <div className="contact-info-heading-left mb-10">
              <h3 className="text-3xl lg:text-4xl font-black text-brand-black mb-4 tracking-tight">
                {content?.contactInfo?.leftHeading}
              </h3>
              <p className="text-lg lg:text-xl text-gray-600 font-medium">
                {content?.contactInfo?.leftSubheading}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {content?.contactInfo?.socials?.map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-item group flex flex-col items-center justify-center gap-4 bg-brand-white p-6 lg:p-8 rounded-[4px] hover:bg-brand-orange hover:text-white transition-all duration-300 text-brand-black"
                >
                  <div className="w-8 h-8 opacity-80 group-hover:opacity-100 transition-opacity">
                    {getIcon(social.icon)}
                  </div>
                  <span className="font-bold text-sm lg:text-base">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
};
