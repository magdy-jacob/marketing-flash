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

import { getPageFromDB, getGlobalSettings } from "@/i18n/getContent";

export const generateMetadata = async ({ params }: { params: Promise<{ lang: Locale }> }) => {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "ar";
  

  const defaultTitle = lang === "ar" ? "أعمالنا | Marketing Flash" : "Our Work | Marketing Flash";
    
  return getMetadata({
    title: defaultTitle,
    description: "أعمالنا | Our Work",
    locale: lang,
    path: "/work",
  });
};

export default async function Work({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  const sections = await getPageFromDB("work", lang);
  const homeSections = await getPageFromDB("home", lang);
  const settings = await getGlobalSettings(lang);

  const navContent = settings.navigation;
  const footerContentData = settings.footer;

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
