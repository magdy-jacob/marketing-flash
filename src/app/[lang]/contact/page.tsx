import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPageSections, getSiteSettings, getPageSeo, getActiveFaqs, getNavigation, getFooter } from "@/lib/api";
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

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  const seo = await getPageSeo("contact", lang);
  
  // Minimal technical fallback if DB is empty
  const defaultTitle = lang === "ar" ? "Marketing Flash" : "Marketing Flash";

  return getMetadata({
    title: seo.seo_title || defaultTitle,
    description: seo.seo_description || "",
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
  const sections = await getPageSections("contact", lang);
  const navContent = await getNavigation(lang);
  const footerContent = await getFooter(lang);
  
  // Reconstruct relational data
  const faqs = await getActiveFaqs(lang);
  const faqContent = {
    ...sections.faq,
    questions: faqs
  };

  const whatsappLink = await getSiteSettings<{whatsapp: string}>("contact").then((c: any) => c?.whatsapp || "");

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} ctaLink={sections.hero.ctaPrimaryLink} />
      
      <ContactHeroSection content={sections.hero} />
      <ContactInfoSection content={{ process: sections.process, contactInfo: sections.contactInfo }} />
      <BeforeWeTalkSection content={sections.beforeWeTalk} />
      <ProjectInquirySection content={sections.inquiry} lang={lang} whatsappLink={whatsappLink} />
       <FaqSection content={faqContent} lang={lang} />
      <ClosingMessageSection content={sections.closingMessage} />
      
      {sections.cta && (
        <CtaSection content={sections.cta} href={sections.hero?.ctaPrimaryLink} />
      )}
      
      <Footer content={footerContent} lang={lang} />
    </main>
  );
}
