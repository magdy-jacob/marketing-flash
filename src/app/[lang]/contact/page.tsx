import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPageContent } from "@/i18n/getContent";
import { Locale, NavigationContent, FooterContent, ContactContent, HomeContent } from "@/data/types";
import { ContactHeroSection } from "@/components/sections/contact/ContactHeroSection";
import dynamic from "next/dynamic";

const BeforeWeTalkSection = dynamic(() => import("@/components/sections/contact/BeforeWeTalkSection").then(mod => mod.BeforeWeTalkSection));
const ProjectInquirySection = dynamic(() => import("@/components/sections/contact/ProjectInquirySection").then(mod => mod.ProjectInquirySection));
const ContactInfoSection = dynamic(() => import("@/components/sections/contact/ContactInfoSection").then(mod => mod.ContactInfoSection));
const FaqSection = dynamic(() => import("@/components/sections/contact/FaqSection").then(mod => mod.FaqSection));
const ClosingMessageSection = dynamic(() => import("@/components/sections/contact/ClosingMessageSection").then(mod => mod.ClosingMessageSection));
const CtaSection = dynamic(() => import("@/components/sections/home/CtaSection").then(mod => mod.CtaSection));

import { getMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  
  const title = lang === "ar" 
    ? "تواصل معنا | Marketing Flash" 
    : "Contact Us | Marketing Flash";
    
  const description = lang === "ar"
    ? "تواصل مع فريق Marketing Flash لبدء مشروعك القادم. نحن هنا لمساعدتك في التسويق، العلامات التجارية، وصناعة المحتوى."
    : "Contact the Marketing Flash team to start your next project. We are here to help with marketing, branding, and content creation.";

  return getMetadata({
    title,
    description,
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
  const navContent = getPageContent("navigation", lang) as NavigationContent;
  const footerContent = getPageContent("footer", lang) as FooterContent;
  const contactContent = getPageContent("contact", lang) as ContactContent;
  const homeContent = getPageContent("home", lang) as HomeContent;

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} />
      
      {/* Contact specific sections */}
      <ContactHeroSection content={contactContent.hero} />
      <BeforeWeTalkSection content={contactContent.beforeWeTalk} />
      <ProjectInquirySection content={contactContent.inquiry} lang={lang} />
      <ContactInfoSection content={contactContent} />
      <FaqSection content={contactContent.faq} lang={lang} />
      <ClosingMessageSection content={contactContent.closingMessage} />
      
      <CtaSection content={homeContent.cta} />
      
      <Footer content={footerContent} lang={lang} />
    </main>
  );
}
