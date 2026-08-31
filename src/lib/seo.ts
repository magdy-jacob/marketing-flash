import { Metadata } from "next";
import { Locale } from "@/data/types";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://marketing-flash.vercel.app/ar";

interface MetadataProps {
  title: string;
  description: string;
  locale: Locale;
  path: string; // e.g. "/about" (without the language prefix)
  image?: string;
  type?: "website" | "article";
}

export function getMetadata({ title, description, locale, path, image, type = "website" }: MetadataProps): Metadata {
  const cleanPath = path === "/" ? "" : path;
  const url = `${SITE_URL}/${locale}${cleanPath}`;
  const enUrl = `${SITE_URL}/en${cleanPath}`;
  const arUrl = `${SITE_URL}/ar${cleanPath}`;
  const defaultImage = `${SITE_URL}/images/og-image.jpg`; // Fallback image

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
      languages: {
        en: enUrl,
        ar: arUrl,
        "x-default": arUrl,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Marketing Flash",
      images: [
        {
          url: image || defaultImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image || defaultImage],
    },
  };
}
