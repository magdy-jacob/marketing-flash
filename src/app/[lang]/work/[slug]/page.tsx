import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CaseStudyHeroSection } from "@/components/sections/work/CaseStudyHeroSection";
import dynamic from "next/dynamic";

const ProjectInformationSection = dynamic(() => import("@/components/sections/work/ProjectInformationSection").then(mod => mod.ProjectInformationSection));
const CaseStudyProblemSection = dynamic(() => import("@/components/sections/work/CaseStudyProblemSection").then(mod => mod.CaseStudyProblemSection));
const WorkProcessSection = dynamic(() => import("@/components/sections/work/WorkProcessSection").then(mod => mod.WorkProcessSection));
const CaseStudyCreativeDirections = dynamic(() => import("@/components/sections/work/CaseStudyCreativeDirections").then(mod => mod.CaseStudyCreativeDirections));
const CaseStudyDesignGallery = dynamic(() => import("@/components/sections/work/CaseStudyDesignGallery").then(mod => mod.CaseStudyDesignGallery));
const CaseStudyReelsSection = dynamic(() => import("@/components/sections/work/CaseStudyReelsSection").then(mod => mod.CaseStudyReelsSection));
const CaseStudyMetaSection = dynamic(() => import("@/components/sections/work/CaseStudyMetaSection").then(mod => mod.CaseStudyMetaSection));
const WorkResultsSection = dynamic(() => import("@/components/sections/work/WorkResultsSection").then(mod => mod.WorkResultsSection));
const CaseStudyTestimonialSlider = dynamic(() => import("@/components/sections/work/CaseStudyTestimonialSlider").then(mod => mod.CaseStudyTestimonialSlider));
const RelatedProjectsSection = dynamic(() => import("@/components/sections/work/RelatedProjectsSection").then(mod => mod.RelatedProjectsSection));
import { getPageContent } from "@/i18n/getContent";
import { Locale, WorkContent, NavigationContent, FooterContent } from "@/data/types";
import { getMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudyTracker } from "@/components/analytics/CaseStudyTracker";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  const arProjects = (getPageContent("work", "ar") as WorkContent).selectedWork.projects;
  const enProjects = (getPageContent("work", "en") as WorkContent).selectedWork.projects;
  
  const arParams = arProjects.map((p) => ({ lang: "ar", slug: p.slug }));
  const enParams = enProjects.map((p) => ({ lang: "en", slug: p.slug }));
  
  return [...arParams, ...enParams];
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

  return getMetadata({
    title: `${project.title} | Marketing Flash`,
    description: project.summary,
    locale: lang,
    path: `/work/${project.slug}`,
    image: project.image,
    type: "article",
  });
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

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://marketing-flash.vercel.app/ar";
  const projectUrl = `${siteUrl}/${lang}/work/${project.slug}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: lang === "ar" ? "الرئيسية" : "Home",
        item: `${siteUrl}/${lang}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: lang === "ar" ? "أعمالنا" : "Work",
        item: `${siteUrl}/${lang}/work`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: projectUrl,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.summary,
    image: project.image,
    url: projectUrl,
    author: {
      "@type": "Organization",
      name: "Marketing Flash",
    },
    about: {
      "@type": "Thing",
      name: project.industry,
    }
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />
      <Navbar currentLang={lang} content={navContent} />
      
      <main className="flex-1 w-full bg-brand-white ">
        <CaseStudyTracker project={project} lang={lang} />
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
