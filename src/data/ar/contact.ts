import { ContactContent } from "../types";

export const contactContent: ContactContent = {
  hero: {
    titleLine1: "عندك فكرة؟",
    titleLine2: "خلينا نخليها",
    titleLine3: "تبدأ صح.",
    description: "من أول فكرة لحد آخر تفصيلة، إحنا هنا عشان نفهم احتياجك ونحوّل فكرتك لخطوة واضحة.",
    ctaPrimary: "تواصل معنا الآن",
    ctaPrimaryLink: "https://wa.me/123456789", // Using a placeholder since no shared config found
    ctaSecondary: "اعرف أكتر عن خدماتنا",
    ctaSecondaryLink: "/work",
  },
  beforeWeTalk: {
    titleLine1: "قبل ما نتكلم...",
    titleLine2: "خلينا نعرف مشروعك.",
    descriptionLine1: "كل معلومة صغيرة بتفرق. من فكرة المشروع وأهدافه، لحد نوع الجمهور والنتيجة اللي نفسك توصل لها. كل ما فهمنا الصورة أكتر، قدرنا نبدأ من المكان الصح.",
  },
  inquiry: {
    stepsTitles: [
      "المشروع",
      "الأهداف",
      "الخدمات",
      "الهوية",
      "التوقيت",
      "التواصل"
    ],
    step1: {
      title: "01. خلينا نبدأ بيك.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اكتب اسمك",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "example@email.com",
      phoneLabel: "رقم الهاتف / واتساب",
      phonePlaceholder: "+20 100 000 0000",
      companyLabel: "اسم الشركة / المؤسسة",
      companyPlaceholder: "اسم مشروعك",
    },
    step2: {
      title: "02. إيه اللي نفسك توصله؟",
      goals: [
        "زيادة الوعي بالبراند",
        "زيادة التفاعل",
        "الوصول لجمهور جديد",
        "زيادة المبيعات / التحويلات",
        "بناء هوية أقوى",
        "إطلاق منتج / خدمة",
        "تنظيم المحتوى والتسويق",
        "أخرى"
      ],
      detailsLabel: "احكيلنا أكتر عن الهدف (اختياري)",
      detailsPlaceholder: "أضف تفاصيل إضافية هنا...",
    },
    step3: {
      title: "03. نقدر نساعدك في إيه؟",
      primaryServices: [
        "التصميم (Design)",
        "المونتاج (Video Editing)",
        "تصوير الفيديو (Videography)"
      ],
      supportingServices: [
        "بناء الهوية (Branding)",
        "صناعة المحتوى (Content Creation)",
        "التسويق الرقمي (Performance Marketing)",
        "التصوير الفوتوغرافي (Photography)",
        "التسويق (Marketing)"
      ],
    },
    step4: {
      title: "04. عرفنا أكتر عن البراند.",
      websiteLabel: "الموقع الإلكتروني (اختياري)",
      websitePlaceholder: "https://yourwebsite.com",
      socialLabel: "إنستجرام / السوشيال ميديا (اختياري)",
      socialPlaceholder: "@youraccount",
      industryLabel: "مجال العمل",
      industryPlaceholder: "مثال: التكنولوجيا، المطاعم، التعليم...",
      descriptionLabel: "وصف المشروع",
      descriptionPlaceholder: "اشرح لنا فكرة مشروعك باختصار...",
    },
    step5: {
      title: "05. إمتى وعايز تبدأ بإمكانيات إيه؟",
      timelineLabel: "الوقت المتوقع للبدء",
      timelineOptions: [
        "في أسرع وقت",
        "خلال أسبوعين",
        "خلال شهر",
        "من شهر إلى 3 شهور",
        "مرن"
      ],
      budgetLabel: "الميزانية المتوقعة (اختياري)",
      budgetOptions: [
        "12K - 14K",
        "14K - 18K",
        "18K - 25K",
        "25K+",
        "لسه مش محدد"
      ],
    },
    step6: {
      title: "06. آخر خطوة... خلينا نبدأ.",
      preferredContactLabel: "طريقة التواصل المفضلة",
      contactOptions: [
        "واتساب",
        "مكالمة هاتفية",
        "البريد الإلكتروني"
      ],
      notesLabel: "في أي حاجة تحب تعرفنا بيها قبل ما نبدأ؟ (اختياري)",
      notesPlaceholder: "أضف ملاحظاتك هنا...",
    },
    navigation: {
      next: "التالي",
      back: "رجوع",
      submit: "خلينا نبدأ المشروع"
    },
    validation: {
      required: "هذا الحقل مطلوب",
      invalidEmail: "بريد إلكتروني غير صالح",
      selectOneOption: "الرجاء اختيار خيار واحد على الأقل"
    },
    success: {
      title: "وصلنا.",
      message: "شكرًا على التفاصيل. فريق Marketing Flash هيراجع مشروعك ويتواصل معاك قريب.",
      ctaPrimary: "تواصل معنا على واتساب",
      ctaSecondary: "العودة للرئيسية"
    }
  },
  process: {
    steps: [
      { num: "01", title: "نتواصل" },
      { num: "02", title: "نحدد الاتجاه" },
      { num: "03", title: "نراجع" },
      { num: "04", title: "نبدأ" },
    ]
  },
  contactInfo: {
    leftHeading: "خليك قريب.",
    leftSubheading: "تابع شغلنا، وشوف إحنا بنعمل إيه.",
    socials: [
      { label: "Instagram", icon: "instagram", url: "https://instagram.com/marketingflash" },
      { label: "Facebook", icon: "facebook", url: "https://facebook.com/marketingflash" },
      { label: "TikTok", icon: "tiktok", url: "https://tiktok.com/@marketingflash" },
      { label: "YouTube", icon: "youtube", url: "https://youtube.com/marketingflash" }
    ],
    rightHeading: "مش بتحب الفورم؟ ولا يهمك.",
    rightSubheading: "تواصل معانا بالطريقة اللي تريحك.",
    details: [
      { label: "Email", value: "hello@marketingflash.com", icon: "email", url: "mailto:hello@marketingflash.com" },
      { label: "Phone", value: "+20 100 000 0000", icon: "phone", url: "tel:+201000000000" },
      { label: "WhatsApp", value: "+20 100 000 0000", icon: "whatsapp", url: "https://wa.me/201000000000" }
    ]
  },
  faq: {
    chapterLabel: "قبل ما نبدأ...",
    title: "عندك سؤال؟ غالبًا هنا هتلاقي إجابته.",
    questions: [
      {
        q: "بتشتغلوا مع مين؟",
        a: "بنشتغل بشكل أساسي مع المؤسسات والعلامات اللي محتاجة حضور بصري وتسويقي احترافي، خصوصًا المدارس والمستشفيات، وكمان مشاريع وعلامات في قطاعات مختلفة حسب احتياج المشروع."
      },
      {
        q: "بتقدموا خدمات إيه؟",
        a: "بنقدم منظومة متكاملة تبدأ من الاستراتيجية والتفكير، وتوصل للتصميم، وصناعة المحتوى، والمونتاج، والتصوير، والفيديو، ودعم الأداء التسويقي حسب احتياج المشروع."
      },
      {
        q: "لو عندنا فريق تسويق بالفعل، نقدر نشتغل معاكم؟",
        a: "طبعًا. ممكن نكون امتداد لفريقك الحالي ونركز على الجانب الإبداعي والتنفيذي، أو نمسك المشروع بشكل متكامل حسب الاحتياج."
      },
      {
        q: "بتبدأوا المشروع إزاي؟",
        a: "بنبدأ بفهم المشروع، الأهداف، الجمهور، والتحديات، وبعدها بنحدد الاتجاه الاستراتيجي ونحوّل الفكرة لخطة واضحة قبل التنفيذ."
      },
      {
        q: "بتحتاجوا إيه مننا قبل ما نبدأ؟",
        a: "بناخد منك المعلومات الأساسية عن البراند، الجمهور، الهدف، وأي مواد أو أصول موجودة، وبعدها بنوجّهك للخطوة التالية بدل ما نطلب منك تجهيز حاجات معقدة من البداية."
      },
      {
        q: "قد إيه بياخد المشروع وقت؟",
        a: "المدة بتختلف حسب نوع المشروع وحجمه. بعد ما نفهم المطلوب بنحدد نطاق واضح وTimeline مناسب للتنفيذ."
      },
      {
        q: "هل نقدر نعرف التكلفة قبل ما نبدأ؟",
        a: "بنحدد التكلفة بناءً على نطاق العمل والخدمات المطلوبة، وبعد فهم المشروع بنقدم تصور واضح للتكلفة والمخرجات."
      },
      {
        q: "أبدأ إزاي مع Marketing Flash؟",
        a: "ببساطة. ابعتلنا تفاصيل مشروعك من خلال النموذج أو تواصل معانا على واتساب، وإحنا نبدأ من هناك."
      }
    ]
  },
  closingMessage: {
    line1: "مش كل مشروع بيبدأ بخطة.",
    line2: "أحيانًا... بيبدأ برسالة.",
    highlight: "برسالة."
  }
};
