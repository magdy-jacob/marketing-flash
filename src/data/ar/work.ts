import { WorkContent } from "../types";

export const workContent: WorkContent = {
  hero: {
    titleLine1: "من التفكير...",
    titleLine2: "للتنفيذ...",
    titleLine3: "للنتيجة.",
    description: "من أول تحليل الفكرة لحد آخر نتيجة، بنبني كل خطوة على أساس واضح عشان يتحول الإبداع من مجرد شكل لأثر حقيقي.",
    ctaPrimary: "ابدأ مشروعك",
    ctaPrimaryLink: "/contact",
    ctaSecondary: "تواصل معنا",
    ctaSecondaryLink: "/contact",
    image: "/images/work_hero.jpg",
  },
  processAfterPublishing: {
    headlineLine1: "مش بنعمل محتوى بس...",
    headlineLine2: "بنشوف بيحصل إيه بعده.",
    steps: [
      {
        number: "01",
        title: "بننشر",
        englishLabel: "Traffic Generation",
        description: "نوصل المحتوى للجمهور الصح.",
      },
      {
        number: "02",
        title: "بنحلل",
        englishLabel: "Conversion Optimization",
        description: "نفهم الناس تفاعلت إزاي.",
      },
      {
        number: "03",
        title: "بنستنتج",
        englishLabel: "Customer Retention",
        description: "نطلع بدروس وقرارات من البيانات.",
      },
      {
        number: "04",
        title: "بنطور",
        englishLabel: "Scalable Growth",
        description: "نكرر اللي نجح ونكبر الأثر.",
      },
      
    ],
    
    transition: "واللي بنعمله... بنقدر نقيسه.",
  },
  brandSystem: {
    heading: "منظومة متكاملة لشراكة حقيقية.",
    centerLabel: "البراند",
    nodes: [
      { number: "01", title: "الهوية", description: "تبني الشخصية" },
      { number: "02", title: "الاستراتيجية", description: "تحدد الاتجاه" },
      { number: "03", title: "المحتوى", description: "يحكي الفكرة" },
      { number: "04", title: "الأداء", description: "يقيس ويكبر الأثر" },
    ],
  },
  selectedWork: {
    headingLine1: "أعمالنا.. هي قصص النجاح اللي",
    headingLine2: "بنفتخر بيها.",
    projects: [
      {
        number: "01",
        client: "Client Name",
        category: "الرعاية الصحية",
        title: "إعادة بناء هوية رقمية لقطاع الرعاية الصحية.",
        description: "مشروع متكامل شمل التصميم، التصوير، وصناعة المحتوى لتحسين حضور العلامة وزيادة التفاعل.",
        services: ["الهوية التجارية", "التصميم", "المحتوى", "تصوير الفيديو"],
        result: "+45%",
        image: "/images/project_placeholder_1.jpg",
        caseStudyLink: "/work/project-01",
        ctaText: "شوف دراسة الحالة",
      },
      {
        number: "02",
        client: "Client Name",
        category: "التعليم",
        title: "استراتيجية محتوى مرئي لعقارات فاخرة.",
        description: "استراتيجية إبداعية ومحتوى مرئي مصمم لبناء حضور أقوى وتحقيق تفاعل أفضل.",
        services: ["الاستراتيجية", "المحتوى", "تصوير الفيديو", "تسويق الأداء"],
        result: "+30%",
        image: "/images/project_placeholder_2.jpg",
        caseStudyLink: "/work/project-02",
        ctaText: "شوف دراسة الحالة",
      },
      {
        number: "03",
        client: "Client Name",
        category: "التكنولوجيا",
        title: "تسويق بالأداء لتطبيق تكنولوجيا مالية.",
        description: "حملة مبنية على استراتيجية واضحة وCreative مستمر وتحسين مبني على البيانات.",
        services: ["تسويق الأداء", "المحتوى", "التصميم"],
        result: "+60%",
        image: "/images/project_placeholder_3.jpg",
        caseStudyLink: "/work/project-03",
        ctaText: "شوف دراسة الحالة",
      }
    ],
  },
  results: {
    heading: "كبرنا... بس لسه بنشتغل بنفس الروح",
    metrics: [
      { value: "50+", label: "مشروع" },
      { value: "4.2M", label: "مشاهدة" },
      { value: "+85%", label: "زيادة في التفاعل" },
      { value: "3X", label: "Return" }
    ],
  },
  statement: {
    heading: "إحنا مش",
    highlight: "أرخص اختيار.",
    description: "نستثمر الوقت والجهد لفهم عملك وتقديم حلول حقيقية تحقق نتائج ملموسة، مش مجرد تصميمات سريعة تنتهي بانتهاء المشروع.",
  },
};
