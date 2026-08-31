import { HomeContent } from "../types";

export const homeContent: HomeContent = {
  hero: {
    tag: "وكالة إبداعية رقمية",
    titleTop: "نحن وكالة إبداعية",
    titleBottom: "رقمية متكاملة",
    description:
      "نقدم خدمات البناء والتطوير والاستشارات للعملاء الذين يقدرون أعلى مستويات الجودة والخدمة لمشاريعهم التجارية والسكنية.",
    cta: "تصفح الاستوديو",
    stats: {
      stat1Value: "+2900",
      stat1Label: "مشروع مكتمل",
      stat2Value: "+100",
      stat2Label: "جائزة حصدناها",
    },
  },
  intro: {
    titleLine1: "براندات كتير كويسة...",
    titleLine2: "بس محدش واخد باله.",
    subtext: "التميز مش رفاهية، هو ضرورة للبقاء. مهمتنا إننا نخلي علامتك التجارية واضحة، مؤثرة، ومستحيل تتجاهلها في زحمة السوق.",
    cta: "و هنا بنبدأ"
  },
  statement: {
    label: "أنت محتاج",
    lineWhite: "لحظة يتحول فيها التفكير...",
    lineOrange: "لحاجة الناس تلاحظها."
  },
  howWeThink: {
    title: "كيف نفكر؟",
    subtitle: "منهجية عمل تبدأ من الفهم العميق وتنتهي بتأثير لا يُنسى.",
    stages: [
      {
        num: "01",
        title: "نسأل",
        description: "نغوص في تفاصيل عالمك لفهم الجذور الحقيقية والتحديات.",
        active: false,
      },
      {
        num: "02",
        title: "نفهم",
        description: "نحلل السوق والمعطيات ونبني رؤيتك الاستراتيجية بوضوح.",
        active: false,
      },
      {
        num: "03",
        title: "نفكر",
        description: "نبتكر حلولًا إبداعية غير تقليدية تخلق الفارق.",
        active: false,
      },
      {
        num: "04",
        title: "نحوّلها",
        description: "نحوّل الأفكار إلى تأثير حقيقي يُرى ويُلاحظ.",
        active: true,
      },
    ],
  },
  services: {
    headlineTop: "من التفكير...",
    headlineBottom: "للتنفيذ.",
    description: "نظام متكامل يغطي كل جوانب حضورك الرقمي والإبداعي.",
    items: [
      {
        id: "strategy",
        title: "الاستراتيجية",
        description: "خطط مدروسة تبني أساسًا قويًا لعلامتك.",
      },
      {
        id: "identity",
        title: "هوية العلامة",
        description: "تصميم بصري فريد يعبر عن جوهر علامتك.",
      },
      {
        id: "content",
        title: "صناعة المحتوى",
        description: "قصص ورسائل تتواصل بعمق مع جمهورك.",
      },
      {
        id: "design",
        title: "تصميم وإبداع",
        description: "مرئيات جذابة تخلق فرقًا واضحًا.",
      },
      {
        id: "video",
        title: "إنتاج الفيديو",
        description: "سرد بصري ديناميكي على أعلى جودة.",
      },
      {
        id: "marketing",
        title: "أداء وتسويق",
        description: "حملات موجهة تحقق نتائج قابلة للقياس.",
      },
    ],
  },
  work: {
    headline: "ماذا غيّرنا؟",
    projects: [
      {
        id: "ofoq",
        title: "مشروع أفق",
        category: "تطوير الهوية البصرية",
        image: "/images/project_ofoq.jpg",
      },
      {
        id: "nova",
        title: "نوڤا هيلث",
        category: "حملة تسويق رقمي",
        image: "/images/project_nova_health.jpg",
      },
      {
        id: "hodor",
        title: "تطبيق حضور",
        category: "تصميم تجربة المستخدم",
        image: "/images/project_hodor.jpg",
      },
    ],
  },
  team: {
    headlineMain: "ورا كل فكرة... في ناس بتحب تعملها",
    headlineSub: "فريق متميز بخبرة كبيرة",
    members: [
      {
        id: "sara",
        name: "سارة أحمد",
        role: "المدير الإبداعي",
        image: "/images/team_01.jpg",
      },
      {
        id: "mohamed",
        name: "محمد كمال",
        role: "مدير الاستراتيجيات",
        image: "/images/team_02.jpg",
      },
      {
        id: "karim",
        name: "كريم حسن",
        role: "كبير المصممين",
        image: "/images/team_03.jpg",
      },
      {
        id: "nour",
        name: "نور العبد",
        role: "مدير التسويق الرقمي",
        image: "/images/team_1.jpg",
      },
      {
        id: "ahmed",
        name: "أحمد طارق",
        role: "مطور واجهات المستخدم",
        image: "/images/team_2.jpg",
      },
      {
        id: "layla",
        name: "ليلى محمود",
        role: "صانعة محتوى",
        image: "/images/team_3.jpg",
      },
    ],
  },
  stats: {
    heading: "النتيجة بالأرقام.",
    metrics: [
      { value: "50+", label: "مشروع" },
      { value: "4.2M", label: "مشاهدة" },
      { value: "+85%", label: "زيادة في التفاعل" },
      { value: "3X", label: "Return" }
    ],
  },
  finalStatement: {
    line1: "مش هدفنا نخلى الناس",
    line2: "تشوف البراند.",
    line3: "هدفنا نخليهم",
    line4: "يفتكروا.",
  },
  cta: {
    headlineLine1: "عندك مشروع؟",
    headlineLine2: "خلينا نبدأ.",
    buttonText: "تواصل معنا",
    buttonLink: "/contact",
  },
};
