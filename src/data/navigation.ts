import { NavigationContent } from "./types";

export const navigationContent: NavigationContent = {
  ar:{
    logo: "إيجاز",
    links: [
      { name: "الرئيسية", href: "/" },
      { name: "من نحن", href: "/about" },
      { name: "أعمالنا", href: "/work" },
      { name: "تواصل معنا", href: "/contact" },
    ],
    cta: "ابدأ مشروعك",
  },
  en:{
    logo: "Ejaz",
    links: [
      { name: "Home", href: "/" },
      { name: "About", href: "/about" },
      { name: "Work", href: "/work" },
      { name: "Contact", href: "/contact" },
    ],
    cta: "Start Project",
  }
};
