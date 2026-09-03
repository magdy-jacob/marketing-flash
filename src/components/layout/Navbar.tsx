"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Container } from "./Container";
import { useGsap } from "@/hooks/useGsap";
import { Locale, NavigationContentData } from "@/data/types";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

interface NavbarProps {
  content: NavigationContentData;
  currentLang: Locale;
  ctaLink?: string;
}

export function Navbar({ content, currentLang, ctaLink }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const finalCtaLink = ctaLink || `/${currentLang}/contact`;
  const isExternalCta = finalCtaLink.startsWith("http");

  // Initial Load Animation
  useGsap((gsap) => {
    if (!headerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".nav-item",
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "power2.out", delay: 0.1 }
      );
    }, headerRef);
    return () => ctx.revert();
  }, []);

  // Mobile Menu Animation
  useGsap((gsap) => {
    if (!menuRef.current) return;
    const ctx = gsap.context(() => {
      if (isOpen) {
        gsap.to(menuRef.current, { autoAlpha: 1, duration: 0.4, ease: "power2.out" });
        gsap.fromTo(
          ".mobile-nav-item",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out", delay: 0.2 }
        );
      } else {
        gsap.to(menuRef.current, { autoAlpha: 0, duration: 0.3, ease: "power2.in" });
      }
    }, menuRef);
    return () => ctx.revert();
  }, [isOpen]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-50 bg-brand-white border-b border-soft-gray  duration-300"
      >
        <Container className="flex items-center justify-between h-20 lg:h-24 relative">
          
          {/* RIGHT: Logo */}
          <div className="flex-shrink-0 z-50">
            <Link
              href={`/${currentLang}`}
              className="nav-item relative flex items-center h-[30px]"
              onClick={() => setIsOpen(false)}
            >
              <Logo />
            </Link>
          </div>

          {/* CENTER: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2 h-full">
            {content.links.map((item) => {
              const isActive = pathname === `/${currentLang}${item.href === "/" ? "" : item.href}`;
              return (
                <Link
                  key={item.href}
                  href={`/${currentLang}${item.href === "/" ? "" : item.href}`}
                  className={`nav-item group relative text-sm font-medium transition-colors duration-300 py-2 ${
                    isActive
                      ? "text-brand-orange"
                      : "text-brand-gray hover:text-brand-black-section"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 w-full h-[1px] bg-brand-orange" />
                  )}
                  {!isActive && (
                    <span className="absolute bottom-0 inset-x-0 w-full h-[1px] bg-brand-orange scale-x-0 origin-start transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* LEFT: CTA & EN Switcher (Desktop) + Hamburger (Mobile) */}
          <div className="flex items-center gap-2 sm:gap-4 z-50">
            
            {/* Lang Switcher (Desktop) */}
            <Link 
              href={pathname.replace(`/${currentLang}`, currentLang === "ar" ? "/en" : "/ar")}
              className="nav-item hidden lg:flex items-center justify-center text-xs font-medium border border-soft-gray px-3 py-1.5 rounded-sm text-brand-black hover:bg-black/5 transition-colors bg-brand-white"
            >
              {currentLang === "ar" ? "EN" : "AR"}
            </Link>

            {/* Primary CTA (Desktop) */}
            <Link
              href={finalCtaLink}
              target={isExternalCta ? "_blank" : undefined}
              rel={isExternalCta ? "noopener noreferrer" : undefined}
              className="nav-item hidden lg:inline-flex items-center justify-center bg-brand-orange text-brand-white font-bold text-sm px-6 py-2.5 rounded-[3px] hover:-translate-y-0.5 transition-transform duration-300 ease-out"
            >
              {content.cta}
            </Link>

            {/* Lang Switcher (Mobile) */}
            <Link 
              href={pathname.replace(`/${currentLang}`, currentLang === "ar" ? "/en" : "/ar")}
              className="lg:hidden flex-shrink-0 flex items-center justify-center text-[10px] font-medium border border-soft-gray px-2 py-1 rounded-sm text-brand-black bg-brand-white"
            >
              {currentLang === "ar" ? "EN" : "AR"}
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              className="lg:hidden flex-shrink-0 text-brand-black p-2 -me-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            
          </div>
        </Container>
      </header>

      {/* Mobile Fullscreen Menu */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-40 bg-brand-white flex flex-col items-center justify-center invisible opacity-0"
      >
        <nav className="flex flex-col items-center gap-8 w-full px-6">
          {content.links.map((item) => {
            const isActive = pathname === `/${currentLang}${item.href === "/" ? "" : item.href}`;
            return (
              <Link
                key={item.href}
                href={`/${currentLang}${item.href === "/" ? "" : item.href}`}
                onClick={() => setIsOpen(false)}
                className={`mobile-nav-item text-4xl sm:text-5xl font-black transition-colors ${
                  isActive ? "text-brand-orange" : "text-brand-black"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          
          <Link
            href={finalCtaLink}
            target={isExternalCta ? "_blank" : undefined}
            rel={isExternalCta ? "noopener noreferrer" : undefined}
            onClick={() => setIsOpen(false)}
            className="mobile-nav-item mt-8 bg-brand-orange text-brand-white font-bold text-lg px-12 py-4 rounded-[3px] w-full max-w-xs text-center"
          >
            {content.cta}
          </Link>
        </nav>
      </div>
    </>
  );
}
