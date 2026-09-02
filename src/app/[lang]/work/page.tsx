import { Locale } from "@/data/types";
import { getPageSections, getPublishedProjects, getPageSeo, getNavigation, getFooter } from "@/lib/api";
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
  const seo = await getPageSeo("work", lang);
  
  // Fallback to section description if seo_description is missing
  const sections = await getPageSections("work", lang);
  const defaultTitle = lang === "ar" ? "Marketing Flash" : "Marketing Flash";
    
  return getMetadata({
    title: seo.seo_title || defaultTitle,
    description: seo.seo_description || sections.hero?.description || "",
    locale: lang,
    path: "/work",
  });
};

export default async function Work({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  const sections = await getPageSections("work", lang);
  const homeSections = await getPageSections("home", lang);
  const navContent = await getNavigation(lang);
  const footerContent = await getFooter(lang);

  // Reconstruct relational data
  const projects = await getPublishedProjects(lang);
  const selectedWorkContent = {
    ...sections.selectedWork,
    projects: projects
  };

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} />
      
      <WorkHeroSection content={sections.hero} />
      
      <SelectedWorkSection content={selectedWorkContent} />
      
      <WorkProcessSection content={sections.processAfterPublishing} />
      
      <WorkBrandSystemSection content={sections.brandSystem} />
      
      <AboutResultsSection content={sections.results} />
      
      <WorkStatementSection content={sections.statement} />
      
      <CtaSection content={homeSections.cta} />
      
      <Footer content={footerContent} lang={lang} />
    </main>
  );
}
