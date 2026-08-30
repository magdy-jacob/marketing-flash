import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPageContent } from "@/i18n/getContent";
import { Locale, NavigationContent, FooterContent, AboutContent, HomeContent } from "@/data/types";
import { AboutHeroSection } from "@/components/sections/about/AboutHeroSection";
import { AboutStorySection } from "@/components/sections/about/AboutStorySection";
import { AboutOurStorySection } from "@/components/sections/about/AboutOurStorySection";
import { AboutJourneySection } from "@/components/sections/about/AboutJourneySection";
import { AboutBeliefsDarkSection } from "@/components/sections/about/AboutBeliefsDarkSection";
import { AboutWorkTogetherSection } from "@/components/sections/about/AboutWorkTogetherSection";
import { AboutResultsSection } from "@/components/sections/about/AboutResultsSection";
import { AboutPhilosophySection } from "@/components/sections/about/AboutPhilosophySection";
import { AboutCapabilitiesSection } from "@/components/sections/about/AboutCapabilitiesSection";
import { TeamSection } from "@/components/sections/home/TeamSection";
import { AboutMemorySection } from "@/components/sections/about/AboutMemorySection";
import { CtaSection } from "@/components/sections/home/CtaSection";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  const navContent = getPageContent("navigation", lang) as NavigationContent;
  const footerContent = getPageContent("footer", lang) as FooterContent;
  const aboutContent = getPageContent("about", lang) as AboutContent;
  const homeContent = getPageContent("home", lang) as HomeContent;

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} />
      <AboutHeroSection content={aboutContent.hero} />
      <AboutStorySection content={aboutContent.story} />
      <AboutOurStorySection content={aboutContent.ourStory} />
      <AboutJourneySection content={aboutContent.journey} />
      
      <AboutPhilosophySection content={aboutContent.philosophy} />
      <AboutCapabilitiesSection content={aboutContent.capabilities} />

      
      <TeamSection content={homeContent.team} />
      <AboutBeliefsDarkSection content={aboutContent.beliefsDark} />
      <AboutWorkTogetherSection content={aboutContent.workTogether} />
      <AboutResultsSection content={aboutContent.results} />
      <CtaSection content={aboutContent.cta} />
      
      <Footer content={footerContent} lang={lang} />
    </main>
  );
}
