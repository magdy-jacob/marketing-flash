import type { Metadata } from "next";
import { Zain, Bricolage_Grotesque } from "next/font/google";
import "../globals.css";

const zain = Zain({
  subsets: ["arabic", "latin"],
  weight: ["400", "700", "900"],
  variable: "--font-zain",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

import { MetaPixel } from "@/components/analytics/MetaPixel";
import { JsonLd } from "@/components/seo/JsonLd";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { BackToTop } from "@/components/ui/BackToTop";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://marketing-flash.com"),
  title: {
    template: "%s | Marketing Flash",
    default: "Marketing Flash",
  },
};

export function generateStaticParams() {
  return [{ lang: "ar" }, { lang: "en" }];
}

import { notFound } from "next/navigation";

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode; 
  params: Promise<{ lang: string }>;
}>) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "ar";

  if (lang !== "ar" && lang !== "en") {
    notFound();
  }

  const dir = lang === "ar" ? "rtl" : "ltr";
  
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://marketing-flash.com";
  const socials = siteConfig.socials;

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Marketing Flash",
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`, // Assuming a logo path
    sameAs: [
      socials.instagram,
      socials.facebook,
      socials.tiktok,
      socials.youtube
    ].filter(Boolean)
  };

  return (
    <html lang={lang} dir={dir} className={`${zain.variable} ${bricolage.variable} antialiased`}>
      <body suppressHydrationWarning className="min-h-screen bg-brand-white text-brand-black flex flex-col font-sans selection:bg-brand-orange selection:text-white overflow-x-hidden">
        <CustomCursor />
        <BackToTop />
        <JsonLd data={orgSchema} />
        {children}
        <MetaPixel />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
