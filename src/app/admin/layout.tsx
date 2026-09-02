import type { Metadata } from "next";
import { Zain, Bricolage_Grotesque } from "next/font/google";
import "./admin.css";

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
  title: {
    template: "%s | Admin - Marketing Flash",
    default: "Admin | Marketing Flash",
  },
};

export default function AdminRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={`${zain.variable} ${bricolage.variable} antialiased`}>
      <body className="min-h-screen bg-brand-orange-light text-white font-sans overflow-x-hidden selection:bg-brand-orange selection:text-white">
        {children}
      </body>
    </html>
  );
}
