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

export const metadata: Metadata = {
  title: "Marketing Flash",
  description: "Premium Arabic Creative Marketing Agency",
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

  return (
    <html lang={lang} dir={dir} className={`${zain.variable} ${bricolage.variable} antialiased`}>
      <body suppressHydrationWarning className="min-h-screen bg-brand-white text-brand-black flex flex-col font-sans selection:bg-brand-orange selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
