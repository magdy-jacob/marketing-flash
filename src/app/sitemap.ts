import { MetadataRoute } from "next";
import { getAllProjectsStatic } from "@/lib/api";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://marketing-flash.com";

// Always render fresh — never cache the sitemap between deployments.
// New published projects must appear without requiring a rebuild.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static routes
  const routes = ["", "/about", "/contact", "/work"];

  // Always fetch current published projects from Supabase (bare client, no cookies)
  // This keeps the sitemap up-to-date without requiring a rebuild.
  const projects = await getAllProjectsStatic();
  const projectSlugs = projects.map((p) => `/work/${p.slug}`);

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
