import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { IntroSection } from "@/components/sections/home/IntroSection";
import { StatementSection } from "@/components/sections/home/StatementSection";
import { HowWeThinkSection } from "@/components/sections/home/HowWeThinkSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { WorkSection } from "@/components/sections/home/WorkSection";
import { TeamSection } from "@/components/sections/home/TeamSection";
import { AboutResultsSection } from "@/components/sections/about/AboutResultsSection";
import { FinalStatementSection } from "@/components/sections/home/FinalStatementSection";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { getPageContent } from "@/i18n/getContent";
import { Locale, HomeContent, NavigationContent, FooterContent } from "@/data/types";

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
    <main className="flex flex-col min-h-screen">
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
