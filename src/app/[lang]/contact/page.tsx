import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Locale } from "@/data/types";
import { ContactHeroSection } from "@/components/sections/contact/ContactHeroSection";
import dynamic from "next/dynamic";

const BeforeWeTalkSection = dynamic(() => import("@/components/sections/contact/BeforeWeTalkSection").then(mod => mod.BeforeWeTalkSection));
const ProjectInquirySection = dynamic(() => import("@/components/sections/contact/ProjectInquirySection").then(mod => mod.ProjectInquirySection));
const ContactInfoSection = dynamic(() => import("@/components/sections/contact/ContactInfoSection").then(mod => mod.ContactInfoSection));
const FaqSection = dynamic(() => import("@/components/sections/contact/FaqSection").then(mod => mod.FaqSection));
const ClosingMessageSection = dynamic(() => import("@/components/sections/contact/ClosingMessageSection").then(mod => mod.ClosingMessageSection));
const CtaSection = dynamic(() => import("@/components/sections/home/CtaSection").then(mod => mod.CtaSection));

import { getMetadata } from "@/lib/seo";

import { contactContent } from "@/data/contact";
import { navigationContent } from "@/data/navigation";
import { footerContent } from "@/data/footer";
import { siteConfig } from "@/data/siteConfig";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  
  // Minimal technical fallback since we are removing DB dependency
  const defaultTitle = lang === "ar" ? "تواصل معنا | Marketing Flash" : "Contact Us | Marketing Flash";

  return getMetadata({
    title: defaultTitle,
    description: "",
    locale: lang,
    path: "/contact",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  
  const sections = contactContent[lang];
  const navContent = navigationContent[lang];
  const footerContentData = footerContent[lang];
  
  const whatsappLink = siteConfig.contact.whatsapp;

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} ctaLink={sections.hero.ctaPrimaryLink} />
      
      <ContactHeroSection content={sections.hero} />
      <ContactInfoSection content={{ process: sections.process, contactInfo: sections.contactInfo }} />
      <BeforeWeTalkSection content={sections.beforeWeTalk} />
      <ProjectInquirySection content={sections.inquiry} lang={lang} whatsappLink={whatsappLink} />
      <FaqSection content={sections.faq} lang={lang} />
      <ClosingMessageSection content={sections.closingMessage} />
      
      <Footer content={footerContentData} lang={lang} />
    </main>
  );
}
