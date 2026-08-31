import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/home/HeroSection";
import dynamic from "next/dynamic";

const IntroSection = dynamic(() => import("@/components/sections/home/IntroSection").then(mod => mod.IntroSection));
const StatementSection = dynamic(() => import("@/components/sections/home/StatementSection").then(mod => mod.StatementSection));
const HowWeThinkSection = dynamic(() => import("@/components/sections/home/HowWeThinkSection").then(mod => mod.HowWeThinkSection));
const ServicesSection = dynamic(() => import("@/components/sections/home/ServicesSection").then(mod => mod.ServicesSection));
const WorkSection = dynamic(() => import("@/components/sections/home/WorkSection").then(mod => mod.WorkSection));
const TeamSection = dynamic(() => import("@/components/sections/home/TeamSection").then(mod => mod.TeamSection));
const AboutResultsSection = dynamic(() => import("@/components/sections/about/AboutResultsSection").then(mod => mod.AboutResultsSection));
const FinalStatementSection = dynamic(() => import("@/components/sections/home/FinalStatementSection").then(mod => mod.FinalStatementSection));
const CtaSection = dynamic(() => import("@/components/sections/home/CtaSection").then(mod => mod.CtaSection));
import { getPageContent } from "@/i18n/getContent";
import { Locale, HomeContent, NavigationContent, FooterContent } from "@/data/types";
import { getMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  
  const title = lang === "ar" 
    ? "Marketing Flash | وكالة تسويق إبداعية" 
    : "Marketing Flash | Creative Marketing Agency";
    
  const description = lang === "ar"
    ? "وكالة تسويق إبداعية تبني علامات تجارية تستحق الظهور. نقدم خدمات التسويق، صناعة المحتوى، الإنتاج الفني، وتطوير الهوية البصرية للشركات والمدارس والمستشفيات."
    : "A creative marketing agency building brands that deserve to be seen. We provide marketing, content creation, video production, and branding for businesses, schools, and healthcare.";

  return getMetadata({
    title,
    description,
    locale: lang,
    path: "/",
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  const homeContent = getPageContent("home", lang) as HomeContent;
  const navContent = getPageContent("navigation", lang) as NavigationContent;
  const footerContent = getPageContent("footer", lang) as FooterContent;

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} />
      <HeroSection content={homeContent.hero} />
      <IntroSection content={homeContent.intro} />
      <StatementSection content={homeContent.statement} />
      <HowWeThinkSection content={homeContent.howWeThink} />
      <ServicesSection content={homeContent.services} />
      <WorkSection content={homeContent.work} />
      <TeamSection content={homeContent.team} />
      <AboutResultsSection content={homeContent.stats} />
      <FinalStatementSection content={homeContent.finalStatement} />
      <CtaSection content={homeContent.cta} />
      <Footer content={footerContent} lang={lang} />
    </main>
  );
}
