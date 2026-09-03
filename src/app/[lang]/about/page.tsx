import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Locale } from "@/data/types";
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

import { aboutContent } from "@/data/about";
import { navigationContent } from "@/data/navigation";
import { footerContent } from "@/data/footer";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  
  // Minimal technical fallback since we are removing DB dependency
  const defaultTitle = lang === "ar" ? "من نحن | Marketing Flash" : "About Us | Marketing Flash";

  return getMetadata({
    title: defaultTitle,
    description: "",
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
  
  const navContent = navigationContent[lang];
  const footerContentData = footerContent[lang];
  const sections = aboutContent[lang];

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} />
      <AboutHeroSection content={sections.hero} />
      <AboutStorySection content={sections.story} />
      <AboutOurStorySection content={sections.ourStory} />
      <AboutJourneySection content={sections.journey} />
      <AboutPhilosophySection content={sections.philosophy} />
      <AboutCapabilitiesSection content={sections.capabilities} />
      <AboutBeliefsDarkSection content={sections.beliefsDark} />
      <AboutWorkTogetherSection content={sections.workTogether} />
      <AboutResultsSection content={sections.results} />
      <AboutMemorySection content={sections.memory} />
      <CtaSection content={sections.cta} />
      <Footer content={footerContentData} lang={lang} />
    </main>
  );
}
