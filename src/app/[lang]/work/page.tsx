import { Locale, NavigationContent, FooterContent, WorkContent, HomeContent } from "@/data/types";
import { getPageContent } from "@/i18n/getContent";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { WorkHeroSection } from "@/components/sections/work/WorkHeroSection";
import dynamic from "next/dynamic";

const WorkProcessSection = dynamic(() => import("@/components/sections/work/WorkProcessSection").then(mod => mod.WorkProcessSection));
const WorkBrandSystemSection = dynamic(() => import("@/components/sections/work/WorkBrandSystemSection").then(mod => mod.WorkBrandSystemSection));
const SelectedWorkSection = dynamic(() => import("@/components/sections/work/SelectedWorkSection").then(mod => mod.SelectedWorkSection));
const AboutResultsSection = dynamic(() => import("@/components/sections/about/AboutResultsSection").then(mod => mod.AboutResultsSection));
const WorkStatementSection = dynamic(() => import("@/components/sections/work/WorkStatementSection").then(mod => mod.WorkStatementSection));

import { getMetadata } from "@/lib/seo";

export const generateMetadata = async ({ params }: { params: Promise<{ lang: Locale }> }) => {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "ar";
  const workContent = getPageContent("work", lang) as WorkContent;
  
  const title = lang === "ar" 
    ? "أعمالنا | مشاريع Marketing Flash التسويقية" 
    : "Our Work | Marketing Flash Portfolio";
    
  return getMetadata({
    title,
    description: workContent.hero.description,
    locale: lang,
    path: "/work",
  });
};

export default async function WorkPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  const navContent = getPageContent("navigation", lang) as NavigationContent;
  const footerContent = getPageContent("footer", lang) as FooterContent;
  const workContent = getPageContent("work", lang) as WorkContent;
  const homeContent = getPageContent("home", lang) as HomeContent;

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} />
      
      <WorkHeroSection content={workContent.hero} />
      
      <WorkProcessSection content={workContent.processAfterPublishing} />
      
      <WorkBrandSystemSection content={workContent.brandSystem} />
      
      <SelectedWorkSection content={workContent.selectedWork} />
      
      <AboutResultsSection content={workContent.results} />
      
      <WorkStatementSection content={workContent.statement} />
      
      <CtaSection content={homeContent.cta} />
      
      <Footer content={footerContent} lang={lang} />
    </main>
  );
}
