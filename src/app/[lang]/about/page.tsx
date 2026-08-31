import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPageContent } from "@/i18n/getContent";
import { Locale, NavigationContent, FooterContent, AboutContent, HomeContent } from "@/data/types";
import { AboutHeroSection } from "@/components/sections/about/AboutHeroSection";
import dynamic from "next/dynamic";

const AboutStorySection = dynamic(() => import("@/components/sections/about/AboutStorySection").then(mod => mod.AboutStorySection));
const AboutOurStorySection = dynamic(() => import("@/components/sections/about/AboutOurStorySection").then(mod => mod.AboutOurStorySection));
const AboutJourneySection = dynamic(() => import("@/components/sections/about/AboutJourneySection").then(mod => mod.AboutJourneySection));
const AboutBeliefsDarkSection = dynamic(() => import("@/components/sections/about/AboutBeliefsDarkSection").then(mod => mod.AboutBeliefsDarkSection));
const AboutWorkTogetherSection = dynamic(() => import("@/components/sections/about/AboutWorkTogetherSection").then(mod => mod.AboutWorkTogetherSection));
const AboutResultsSection = dynamic(() => import("@/components/sections/about/AboutResultsSection").then(mod => mod.AboutResultsSection));
const AboutPhilosophySection = dynamic(() => import("@/components/sections/about/AboutPhilosophySection").then(mod => mod.AboutPhilosophySection));
const AboutCapabilitiesSection = dynamic(() => import("@/components/sections/about/AboutCapabilitiesSection").then(mod => mod.AboutCapabilitiesSection));
const TeamSection = dynamic(() => import("@/components/sections/home/TeamSection").then(mod => mod.TeamSection));
const AboutMemorySection = dynamic(() => import("@/components/sections/about/AboutMemorySection").then(mod => mod.AboutMemorySection));
const CtaSection = dynamic(() => import("@/components/sections/home/CtaSection").then(mod => mod.CtaSection));

import { getMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  
  const title = lang === "ar" 
    ? "من نحن | فريق الإبداع في Marketing Flash" 
    : "About Marketing Flash | Our Creative Team";
    
  const description = lang === "ar"
    ? "تعرف على قصة Marketing Flash، وكالة التسويق الإبداعية التي تجمع بين الشغف، الإستراتيجية، والتنفيذ لمساعدة الشركات والمؤسسات على النمو."
    : "Discover the story of Marketing Flash, the creative marketing agency combining passion, strategy, and execution to help businesses grow.";

  return getMetadata({
    title,
    description,
    locale: lang,
    path: "/about",
  });
}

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
