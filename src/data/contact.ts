import { ContactContent } from "./types";
import { siteConfig } from "./siteConfig";

export const contactContent: ContactContent = {
  ar:{
    hero: {
      titleLine1: "عندك فكرة؟",
      titleLine2: "خلينا نخليها",
      titleLine3: "تبدأ صح.",
      description: "من أول فكرة لحد آخر تفصيلة، إحنا هنا عشان نفهم احتياجك ونحوّل فكرتك لخطوة واضحة.",
      ctaPrimary: "تواصل معنا الآن",
      ctaPrimaryLink: siteConfig.contact.whatsapp,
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
        { label: "Instagram", icon: "instagram", url: siteConfig.socials.instagram },
        { label: "Facebook", icon: "facebook", url: siteConfig.socials.facebook },
        { label: "TikTok", icon: "tiktok", url: siteConfig.socials.tiktok },
        { label: "YouTube", icon: "youtube", url: siteConfig.socials.youtube }
      ],
      rightHeading: "مش بتحب الفورم؟ ولا يهمك.",
      rightSubheading: "تواصل معانا بالطريقة اللي تريحك.",
      details: [
        { label: "Email", value: siteConfig.contact.email, icon: "email", url: `mailto:${siteConfig.contact.email}` },
        { label: "Phone", value: siteConfig.contact.phoneDisplay, icon: "phone", url: `tel:${siteConfig.contact.phoneTel}` },
        { label: "WhatsApp", value: siteConfig.contact.phoneDisplay, icon: "whatsapp", url: siteConfig.contact.whatsapp }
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
  },
  en: {
    hero: {
      titleLine1: "Have an idea?",
      titleLine2: "Let's make it",
      titleLine3: "start right.",
      description: "From the very first thought to the finest detail, we're here to understand your needs and turn your idea into a clear step.",
      ctaPrimary: "Contact Us Now",
      ctaPrimaryLink: siteConfig.contact.whatsapp,
      ctaSecondary: "Learn more about our services",
      ctaSecondaryLink: "/work",
    },
    beforeWeTalk: {
      titleLine1: "Before we talk...",
      titleLine2: "Let's get to know your project.",
      descriptionLine1: "Every little detail matters. From the project idea and its goals, to the target audience and the result you want to achieve. The more we understand the picture, the better we can start from the right place.",
    },
    inquiry: {
      stepsTitles: [
        "Project",
        "Goals",
        "Services",
        "Brand",
        "Timeline",
        "Contact"
      ],
      step1: {
        title: "01. Let's start with you.",
        nameLabel: "Full Name",
        namePlaceholder: "Enter your name",
        emailLabel: "Email Address",
        emailPlaceholder: "example@email.com",
        phoneLabel: "Phone Number / WhatsApp",
        phonePlaceholder: "+1 234 567 8900",
        companyLabel: "Company / Organization",
        companyPlaceholder: "Your project name",
      },
      step2: {
        title: "02. What are you trying to achieve?",
        goals: [
          "Increase brand awareness",
          "Increase engagement",
          "Reach new audience",
          "Increase sales / conversions",
          "Build a stronger identity",
          "Launch a product / service",
          "Organize content and marketing",
          "Other"
        ],
        detailsLabel: "Tell us more about your goal (optional)",
        detailsPlaceholder: "Add extra details here...",
      },
      step3: {
        title: "03. What do you need from us?",
        primaryServices: [
          "Design",
          "Video Editing",
          "Videography"
        ],
        supportingServices: [
          "Branding",
          "Content Creation",
          "Performance Marketing",
          "Photography",
          "Marketing"
        ],
      },
      step4: {
        title: "04. Tell us more about your brand.",
        websiteLabel: "Website (optional)",
        websitePlaceholder: "https://yourwebsite.com",
        socialLabel: "Instagram / Social Media (optional)",
        socialPlaceholder: "@youraccount",
        industryLabel: "Industry",
        industryPlaceholder: "e.g., Tech, F&B, Education...",
        descriptionLabel: "Project Description",
        descriptionPlaceholder: "Briefly explain your project idea...",
      },
      step5: {
        title: "05. When and within what scope do you want to start?",
        timelineLabel: "Expected Timeline",
        timelineOptions: [
          "ASAP",
          "Within 2 weeks",
          "Within 1 month",
          "1-3 months",
          "Flexible"
        ],
        budgetLabel: "Expected Budget (optional)",
        budgetOptions: [
          "12K - 14K",
          "14K - 18K",
          "18K - 25K",
          "25K+",
          "لسه مش محدد"
        ],
      },
      step6: {
        title: "06. One last step... let's start.",
        preferredContactLabel: "Preferred contact method",
        contactOptions: [
          "WhatsApp",
          "Phone Call",
          "Email"
        ],
        notesLabel: "Anything else you'd like us to know? (optional)",
        notesPlaceholder: "Add your notes here...",
      },
      navigation: {
        next: "Next",
        back: "Back",
        submit: "Let's start the project"
      },
      validation: {
        required: "This field is required",
        invalidEmail: "Invalid email address",
        selectOneOption: "Please select at least one option"
      },
      success: {
        title: "Received.",
        message: "Thanks for the details. The Marketing Flash team will review your project and get back to you soon.",
        ctaPrimary: "Contact us on WhatsApp",
        ctaSecondary: "Back to Home"
      }
    },
    process: {
      steps: [
        { num: "01", title: "CONTACT" },
        { num: "02", title: "DEFINE" },
        { num: "03", title: "REVIEW" },
        { num: "04", title: "START" },
      ]
    },
    contactInfo: {
      leftHeading: "Stay close.",
      leftSubheading: "Follow our work, and see what we do.",
      socials: [
        { label: "Instagram", icon: "instagram", url: siteConfig.socials.instagram },
        { label: "Facebook", icon: "facebook", url: siteConfig.socials.facebook },
        { label: "TikTok", icon: "tiktok", url: siteConfig.socials.tiktok },
        { label: "YouTube", icon: "youtube", url: siteConfig.socials.youtube }
      ],
      rightHeading: "Don't like forms? No worries.",
      rightSubheading: "Reach out to us the way you prefer.",
      details: [
        { label: "Email", value: siteConfig.contact.email, icon: "email", url: `mailto:${siteConfig.contact.email}` },
        { label: "Phone", value: siteConfig.contact.phoneDisplay, icon: "phone", url: `tel:${siteConfig.contact.phoneTel}` },
        { label: "WhatsApp", value: siteConfig.contact.phoneDisplay, icon: "whatsapp", url: siteConfig.contact.whatsapp }
      ]
    },
    faq: {
      chapterLabel: "Before we start...",
      title: "Have a question? You'll likely find the answer here.",
      questions: [
        {
          q: "Who do you work with?",
          a: "We primarily work with organizations and brands that need a professional visual and marketing presence, especially schools and hospitals, as well as projects and brands in various sectors depending on their needs."
        },
        {
          q: "What services do you offer?",
          a: "We offer an integrated system that starts from strategy and thinking, and reaches design, content creation, video editing, photography, videography, and marketing performance support depending on the project's needs."
        },
        {
          q: "If we already have a marketing team, can we work with you?",
          a: "Absolutely. We can act as an extension of your current team, focusing on the creative and execution aspects, or we can handle the project entirely depending on your needs."
        },
        {
          q: "How do you start a project?",
          a: "We begin by understanding the project, its goals, the audience, and the challenges. After that, we set the strategic direction and turn the idea into a clear plan before execution."
        },
        {
          q: "What do you need from us before starting?",
          a: "We collect basic information about your brand, audience, goals, and any existing materials or assets. Then we guide you to the next step instead of asking you to prepare complex things from the start."
        },
        {
          q: "How long does a project take?",
          a: "The duration varies depending on the type and size of the project. Once we understand the requirements, we define a clear scope and a suitable timeline for execution."
        },
        {
          q: "Can we know the cost before we start?",
          a: "We determine the cost based on the scope of work and requested services. After understanding the project, we provide a clear estimate for the cost and deliverables."
        },
        {
          q: "How do I start with Marketing Flash?",
          a: "Simply send us your project details through the form or contact us on WhatsApp, and we will take it from there."
        }
      ]
    },
    closingMessage: {
      line1: "Not every project starts with a plan.",
      line2: "Sometimes... it starts with a message.",
      highlight: "a message."
    }
  }
};
