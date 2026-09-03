import { homeContent as homeAr } from "@/data/home";
import { homeContent as homeEn } from "@/data/en/home";
import { navigationContent as navAr } from "@/data/navigation";
import { navigationContent as navEn } from "@/data/en/navigation";
import { footerContent as footerAr } from "@/data/footer";
import { footerContent as footerEn } from "@/data/en/footer";
import { aboutContent as aboutAr } from "@/data/about";
import { aboutContent as aboutEn } from "@/data/en/about";
import { contactContent as contactAr } from "@/data/contact";
import { contactContent as contactEn } from "@/data/en/contact";
import { workContent as workAr } from "@/data/work";
import { workContent as workEn } from "@/data/en/work";
import { Locale } from "@/data/types";

const dictionaries = {
  ar: {
    home: homeAr,
    navigation: navAr,
    footer: footerAr,
    about: aboutAr,
    contact: contactAr,
    work: workAr,
  },
  en: {
    home: homeEn,
    navigation: navEn,
    footer: footerEn,
    about: aboutEn,
    contact: contactEn,
    work: workEn,
  },
};

export function getPageContent(page: "home" | "navigation" | "footer" | "about" | "contact" | "work", lang: Locale) {
  return dictionaries[lang][page];
}
