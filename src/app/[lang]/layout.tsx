import type { Metadata } from "next";
import { Tajawal, Bricolage_Grotesque } from "next/font/google";
import "../globals.css";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "Creative Marketing Agency",
  description: "Premium Arabic Creative Marketing Agency",
};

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
    <html lang={lang} dir={dir} className={`${tajawal.variable} ${bricolage.variable} antialiased`}>
      <body suppressHydrationWarning className="min-h-screen bg-brand-white text-brand-black flex flex-col font-sans selection:bg-brand-orange selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
