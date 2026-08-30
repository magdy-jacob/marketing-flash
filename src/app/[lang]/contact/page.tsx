import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPageContent } from "@/i18n/getContent";
import { Locale, NavigationContent, FooterContent, ContactContent, HomeContent } from "@/data/types";
import { ContactHeroSection } from "@/components/sections/contact/ContactHeroSection";
import { BeforeWeTalkSection } from "@/components/sections/contact/BeforeWeTalkSection";
import { ProjectInquirySection } from "@/components/sections/contact/ProjectInquirySection";
import { ContactInfoSection } from "@/components/sections/contact/ContactInfoSection";
import { FaqSection } from "@/components/sections/contact/FaqSection";
import { ClosingMessageSection } from "@/components/sections/contact/ClosingMessageSection";
import { CtaSection } from "@/components/sections/home/CtaSection";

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
    <main className="flex flex-col min-h-screen bg-[#F8F7F4]">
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
