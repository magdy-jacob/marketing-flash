"use client";

import { useRef } from "react";
import Link from "next/link";
import { Container } from "./Container";
import { useGsap } from "@/hooks/useGsap";
import { FooterContentData } from "@/data/types";
import { Logo } from "@/components/ui/Logo";

interface FooterProps {
  content: FooterContentData;
  lang: "ar" | "en";
}

export function Footer({ content, lang }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useGsap((gsap) => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 95%",
          end: "bottom bottom",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(".footer-logo", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
        .fromTo(".footer-desc", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
        .fromTo(".footer-nav", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
        .fromTo(".footer-copy", { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out" }, "-=0.4");
        
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className=" pt-24 pb-8 lg:pt-32 lg:pb-12 mt-auto overflow-hidden">
      <Container>
        <div className="flex flex-col items-center justify-center text-center w-full max-w-2xl mx-auto">
          
          {/* Agency Name / Logo */}
          <Link href={`/${lang}`} className="footer-logo mb-8 block hover:opacity-90 transition-opacity">
            <Logo context="footer" className="scale-110 md:scale-135" />
          </Link>

          {/* Description */}
          <p className="footer-desc text-sm lg:text-base text-brand-gray mb-12">
            {content.description}
          </p>

          {/* Navigation */}
          <nav className="footer-nav flex flex-wrap justify-center gap-8 lg:gap-12 mb-32 lg:mb-40">
            {content.links.map((link, i) => (
              <Link key={i} href={`/${lang}${link.href}`} className="group relative text-sm lg:text-base font-medium text-brand-gray hover:text-brand-black-section transition-colors duration-300 pb-1">
                {link.name}
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-orange scale-x-0 origin-right group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </Link>
            ))}
          </nav>

          {/* Copyright & Legal */}
          <div className="footer-copy flex flex-col sm:flex-row items-center justify-center gap-4 text-[11px] lg:text-xs text-brand-gray">
            <span>
              {content.copyright}
            </span>
          </div>

        </div>
      </Container>
    </footer>
  );
}
