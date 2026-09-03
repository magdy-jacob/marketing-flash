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
import { Locale } from "@/data/types";
import { getMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudyTracker } from "@/components/analytics/CaseStudyTracker";
import { CtaSection } from "@/components/sections/home/CtaSection";

import { workContent } from "@/data/work";
import { homeContent } from "@/data/home";
import { navigationContent } from "@/data/navigation";
import { footerContent } from "@/data/footer";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

// Allow on-demand rendering for slugs published after the last build.
// Pre-generated slugs (from generateStaticParams) are still served from
// the static cache; new slugs are rendered dynamically on first request.
export const dynamicParams = true;

export async function generateStaticParams() {
  const arProjects = workContent.ar.selectedWork.projects;
  const enProjects = workContent.en.selectedWork.projects;
  
  const arParams = arProjects.map((p) => ({ lang: "ar", slug: p.slug }));
  const enParams = enProjects.map((p) => ({ lang: "en", slug: p.slug }));
  
  return [...arParams, ...enParams];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang || "ar") as Locale;
  const slug = resolvedParams?.slug;
  const project = workContent[lang].selectedWork.projects.find(p => p.slug === slug);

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
  const project = workContent[lang].selectedWork.projects.find(p => p.slug === slug);

  if (!project) {
    notFound();
  }

  const workContentData = workContent[lang];
  const navContent = navigationContent[lang];
  const footerContentData = footerContent[lang];
  const homeSections = homeContent[lang];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://marketing-flash.com";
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
        {project.problem && <CaseStudyProblemSection project={project} lang={lang} />}
        {project.solutionProcess && <WorkProcessSection content={project.solutionProcess} />}
        {project.creativeDirections && <CaseStudyCreativeDirections content={project.creativeDirections} lang={lang} />}
        {project.designGallery && <CaseStudyDesignGallery content={project.designGallery} lang={lang} />}
        {project.reels && <CaseStudyReelsSection content={project.reels} lang={lang} />}
        {project.metaPerformance && <CaseStudyMetaSection content={project.metaPerformance} lang={lang} />}
        {project.results && <WorkResultsSection content={project.results} />}
        {project.testimonials && <CaseStudyTestimonialSlider content={project.testimonials} lang={lang} />}
        <RelatedProjectsSection currentProjectSlug={project.slug} allProjects={workContentData.selectedWork.projects} lang={lang} />
        <CtaSection content={homeSections.cta} />
      </main>
      
      <Footer lang={lang} content={footerContentData} />
    </>
  );
}
