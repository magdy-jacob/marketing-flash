import { MetadataRoute } from "next";
import { getPageContent } from "@/i18n/getContent";
import { WorkContent } from "@/data/types";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://marketing-flash.vercel.app/ar";

export default function sitemap(): MetadataRoute.Sitemap {
  // Static routes
  const routes = ["", "/about", "/contact", "/work"];

  // Fetch project slugs from local data (slugs are the same across locales)
  const workContent = getPageContent("work", "ar") as WorkContent;
  const projectSlugs = workContent.selectedWork.projects.map((p) => `/work/${p.slug}`);

  const allPaths = [...routes, ...projectSlugs];

  return allPaths.flatMap((path) => {
    return [
      {
        url: `${SITE_URL}/ar${path}`,
        lastModified: new Date(),
        alternates: {
          languages: {
            ar: `${SITE_URL}/ar${path}`,
            en: `${SITE_URL}/en${path}`,
          },
        },
      },
      {
        url: `${SITE_URL}/en${path}`,
        lastModified: new Date(),
        alternates: {
          languages: {
            ar: `${SITE_URL}/ar${path}`,
            en: `${SITE_URL}/en${path}`,
          },
        },
      },
    ];
  });
}
