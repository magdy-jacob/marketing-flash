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
import { getPageSections, getActiveServices, getPublishedProjects, getActiveTeamMembers, getPageSeo, getNavigation, getFooter } from "@/lib/api";
import { Locale } from "@/data/types";
import { getMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  const seo = await getPageSeo("home", lang);
  
  // Minimal technical fallback if DB is empty
  const defaultTitle = lang === "ar" ? "Marketing Flash" : "Marketing Flash";
  
  return getMetadata({
    title: seo.seo_title || defaultTitle,
    description: seo.seo_description || "",
    locale: lang,
    path: "/",
  });
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  
  const sections = await getPageSections("home", lang);
  const navContent = await getNavigation(lang);
  const footerContent = await getFooter(lang);
  
  // Reconstruct relational data
  const services = await getActiveServices(lang);
  const projects = await getPublishedProjects(lang);
  const team = await getActiveTeamMembers(lang);

  const servicesContent = {
    ...sections.services,
    items: services
  };
  
  // Format projects exactly as the component expects
  const workContent = {
    ...sections.work,
    projects: projects.map(p => ({
      id: p.slug,
      title: p.title,
      category: p.category,
      image: p.image || p.cover_image_url
    }))
  };
  
  const teamContent = {
    ...sections.team,
    members: team
  };

  return (
    <main className="flex flex-col min-h-screen bg-brand-white">
      <Navbar content={navContent} currentLang={lang} />
      <HeroSection content={sections.hero} />
      <ClientLogosSection />
      <IntroSection content={sections.intro} />
      <StatementSection content={sections.statement} />
      <HowWeThinkSection content={sections.howWeThink} />
      <ServicesSection content={servicesContent} />
      <SelectedWorkSection content={workContent} />
      <TeamSection content={teamContent} />
      <AboutResultsSection content={sections.stats} />
      <FinalStatementSection content={sections.finalStatement} />
      <CtaSection content={sections.cta} />
      <Footer content={footerContent} lang={lang} />
    </main>
  );
}
