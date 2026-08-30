import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CaseStudyHeroSection } from "@/components/sections/work/CaseStudyHeroSection";
import { ProjectInformationSection } from "@/components/sections/work/ProjectInformationSection";
import { CaseStudyProblemSection } from "@/components/sections/work/CaseStudyProblemSection";
import { WorkProcessSection } from "@/components/sections/work/WorkProcessSection";
import { CaseStudyCreativeDirections } from "@/components/sections/work/CaseStudyCreativeDirections";
import { CaseStudyDesignGallery } from "@/components/sections/work/CaseStudyDesignGallery";
import { CaseStudyReelsSection } from "@/components/sections/work/CaseStudyReelsSection";
import { CaseStudyMetaSection } from "@/components/sections/work/CaseStudyMetaSection";
import { WorkResultsSection } from "@/components/sections/work/WorkResultsSection";
import { CaseStudyTestimonialSlider } from "@/components/sections/work/CaseStudyTestimonialSlider";
import { RelatedProjectsSection } from "@/components/sections/work/RelatedProjectsSection";
import { getPageContent } from "@/i18n/getContent";
import { Locale, WorkContent, NavigationContent, FooterContent } from "@/data/types";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  const slug = resolvedParams?.slug;
  
  const workContent = getPageContent("work", lang) as WorkContent;
  const project = workContent.selectedWork.projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found - Marketing Flash",
    };
  }

  return {
    title: `${project.title} - Marketing Flash`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  const slug = resolvedParams?.slug;
  
  const workContent = getPageContent("work", lang) as WorkContent;
  const navContent = getPageContent("navigation", lang) as NavigationContent;
  const footerContent = getPageContent("footer", lang) as FooterContent;
  const project = workContent.selectedWork.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar currentLang={lang} content={navContent} />
      
      <main className="flex-1 w-full bg-[#fff8e7]">
        <CaseStudyHeroSection project={project} lang={lang} />
        <ProjectInformationSection project={project} lang={lang} />
        <CaseStudyProblemSection project={project} lang={lang} />
        <WorkProcessSection content={project.solutionProcess} />
        <CaseStudyCreativeDirections content={project.creativeDirections} lang={lang} />
        <CaseStudyDesignGallery content={project.designGallery} lang={lang} />
        <CaseStudyReelsSection content={project.reels} lang={lang} />
        <CaseStudyMetaSection content={project.metaPerformance} lang={lang} />
        {project.results && <WorkResultsSection content={project.results} />}
        <CaseStudyTestimonialSlider content={project.testimonials} lang={lang} />
        <RelatedProjectsSection currentProjectSlug={project.slug} allProjects={workContent.selectedWork.projects} lang={lang} />
        {/* Placeholder for future sections: Challenge, Discovery, Strategy, Results, etc. */}
      </main>
      
      <Footer lang={lang} content={footerContent} />
    </>
  );
}
