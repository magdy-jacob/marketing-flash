import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { ClientLogosSection } from "@/components/sections/home/ClientLogosSection";
import dynamic from "next/dynamic";

const IntroSection = dynamic(() => import("@/components/sections/home/IntroSection").then(mod => mod.IntroSection));
const StatementSection = dynamic(() => import("@/components/sections/home/StatementSection").then(mod => mod.StatementSection));
const HowWeThinkSection = dynamic(() => import("@/components/sections/home/HowWeThinkSection").then(mod => mod.HowWeThinkSection));
const ServicesSection = dynamic(() => import("@/components/sections/home/ServicesSection").then(mod => mod.ServicesSection));
const SelectedWorkSection = dynamic(() => import("@/components/sections/work/SelectedWorkSection").then(mod => mod.SelectedWorkSection));
const TeamSection = dynamic(() => import("@/components/sections/home/TeamSection").then(mod => mod.TeamSection));
const AboutResultsSection = dynamic(() => import("@/components/sections/about/AboutResultsSection").then(mod => mod.AboutResultsSection));
const FinalStatementSection = dynamic(() => import("@/components/sections/home/FinalStatementSection").then(mod => mod.FinalStatementSection));
const CtaSection = dynamic(() => import("@/components/sections/home/CtaSection").then(mod => mod.CtaSection));
import { Locale } from "@/data/types";
import { getMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

import { getPageFromDB, getGlobalSettings } from "@/i18n/getContent";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  
  if (lang !== "ar" && lang !== "en") {
    return {};
  }

  // Use static title based on locale since we are removing DB dependency
  const defaultTitle = lang === "ar" ? "ماركتنج فلاش | Marketing Flash" : "Marketing Flash";
  
  return getMetadata({
    title: defaultTitle,
    description: "",
    locale: lang,
    path: "/",
  });
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  
  if (lang !== "ar" && lang !== "en") {
    notFound();
  }

  const sections = await getPageFromDB("home", lang);
  const workPage = await getPageFromDB("work", lang);
  const settings = await getGlobalSettings(lang);

  if (!sections || !settings) {
    notFound();
  }

  const navContent = settings.navigation;
  const footerContentData = settings.footer;
  
  const servicesContent = sections.services;
  
  // For the Home page's selected work, use the data from the work page
  const workContentData = workPage?.selectedWork;
  
  const teamContent = sections.team;

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} />
      <HeroSection content={sections.hero} />
      <ClientLogosSection />
      <IntroSection content={sections.intro} />
      <StatementSection content={sections.statement} />
      <HowWeThinkSection content={sections.howWeThink} />
      <ServicesSection content={servicesContent} />
      <SelectedWorkSection content={workContentData} />
      <TeamSection content={teamContent} />
      <AboutResultsSection content={sections.stats} />
      <FinalStatementSection content={sections.finalStatement} />
      <CtaSection content={sections.cta} />
      <Footer content={footerContentData} lang={lang} />
    </main>
  );
}
