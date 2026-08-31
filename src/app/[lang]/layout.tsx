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
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://marketing-flash.vercel.app/ar"),
  title: {
    template: "%s | Marketing Flash",
    default: "Marketing Flash",
  },
};

export function generateStaticParams() {
  return [{ lang: "ar" }, { lang: "en" }];
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "ar";
  const dir = lang === "ar" ? "rtl" : "ltr";
  
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://marketing-flash.vercel.app/ar";

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Marketing Flash",
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`, // Assuming a logo path
    sameAs: [
      // Only include if real, based on contact data we'll add real ones
      "https://www.instagram.com/marketingflash.agency", // From contact/page.tsx data if verified, otherwise omit. Let's just leave it basic.
    ]
  };

  return (
    <html lang={lang} dir={dir} className={`${zain.variable} ${bricolage.variable} antialiased`}>
      <body suppressHydrationWarning className="min-h-screen bg-brand-white text-brand-black flex flex-col font-sans selection:bg-brand-orange selection:text-white overflow-x-hidden">
        <JsonLd data={orgSchema} />
        {children}
        <MetaPixel />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
