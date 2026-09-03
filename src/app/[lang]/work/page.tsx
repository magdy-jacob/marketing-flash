import { Locale } from "@/data/types";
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

import { workContent } from "@/data/work";
import { homeContent } from "@/data/home";
import { navigationContent } from "@/data/navigation";
import { footerContent } from "@/data/footer";

export const generateMetadata = async ({ params }: { params: Promise<{ lang: Locale }> }) => {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "ar";
  
  const sections = workContent[lang];
  const defaultTitle = lang === "ar" ? "أعمالنا | Marketing Flash" : "Our Work | Marketing Flash";
    
  return getMetadata({
    title: defaultTitle,
    description: sections.hero?.description || "",
    locale: lang,
    path: "/work",
  });
};

export default async function Work({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  
  const sections = workContent[lang];
  const homeSections = homeContent[lang];
  const navContent = navigationContent[lang];
  const footerContentData = footerContent[lang];

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} />
      
      <WorkHeroSection content={sections.hero} />
      
      <SelectedWorkSection content={sections.selectedWork} />
      
      <WorkProcessSection content={sections.processAfterPublishing} />
      
      <WorkBrandSystemSection content={sections.brandSystem} />
      
      <AboutResultsSection content={sections.results} />
      
      <WorkStatementSection content={sections.statement} />
      
      <CtaSection content={homeSections.cta} />
      
      <Footer content={footerContentData} lang={lang} />
    </main>
  );
}
