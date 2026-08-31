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
        slug: "project-01",
        number: "01",
        client: "Client Name",
        industry: "الرعاية الصحية / Healthcare",
        category: "الرعاية الصحية",
        title: "إعادة بناء هوية رقمية لقطاع الرعاية الصحية.",
        summary: "رحلة استراتيجية متكاملة لتحويل أسواق المزرعة من مجرد سوبر ماركت تقليدي إلى وجهة تسوق عصرية تلبي تطلعات الجيل الجديد في السوق السعودي.",
        description: "مشروع متكامل شمل التصميم، التصوير، وصناعة المحتوى لتحسين حضور العلامة وزيادة التفاعل.",
        timeline: "٣ أشهر",
        market: "المملكة العربية السعودية",
        services: ["الهوية التجارية", "التصميم", "المحتوى", "تصوير الفيديو"],
        result: "+45%",
        image: "/images/project_placeholder_1.jpg",
        ctaText: "شوف دراسة الحالة",
        problem: {
          title: "المشكلة كانت فين؟",
          content: "كانت هناك فجوة واضحة بين جودة الخدمة المقدمة والصورة الذهنية للعلامة التجارية لدى الجمهور المستهدف. لم يكن المحتوى يعكس قيمة العلامة الحقيقية.",
        },
        discovery: {
          title: "عرفنا المشكلة إزاي؟",
          insights: [
            { value: "٦٥٪", label: "انخفاض في التفاعل مقارنة بالمنافسين" },
            { value: "٣x", label: "تكلفة الاستحواذ على العميل" },
          ],
        },
        solutionProcess: {
          headlineLine1: "إزاي",
          headlineLine2: "حليناها؟",
          steps: [
            { number: "01", title: "المشكلة", englishLabel: "Problem", description: "تحليل معمق للتحديات الحالية." },
            { number: "02", title: "الفكرة", englishLabel: "Idea", description: "تطوير مفهوم إبداعي جديد." },
            { number: "03", title: "الاستراتيجية", englishLabel: "Strategy", description: "خطة عمل متكاملة للتنفيذ." },
            { number: "04", title: "التنفيذ", englishLabel: "Execution", description: "إطلاق الحملة ومتابعة الأداء." },
          ]
        },
        creativeDirections: [
          { number: "01", title: "التوجه الاستراتيجي", description: "إعادة تعريف صورة البراند وبناء اتجاه واضح يسهّل الوصول للهدف." },
          { number: "02", title: "التوجه الإبداعي", description: "خلق لغة بصرية عصرية تعبّر عن شخصية البراند وتخليه أكثر حضورًا." },
          { number: "03", title: "صناعة المحتوى", description: "تركيز المحتوى على إبراز قيمة المنتج وتسليط الضوء على أهم نقاطه." },
          { number: "04", title: "إدارة الحملات", description: "استهداف دقيق للشرائح المناسبة مع تحسين مستمر للأداء والنتائج." }
        ],
        designGallery: [
          { image: "/images/project_placeholder_1.jpg", label: "01" },
          { image: "/images/project_placeholder_2.jpg", label: "02" },
          { image: "/images/project_placeholder_3.jpg", label: "03" },
          { image: "/images/project_placeholder_1.jpg", label: "04" },
          { image: "/images/project_placeholder_2.jpg", label: "05" },
          { image: "/images/project_placeholder_3.jpg", label: "06" }
        ],
        reels: [
          {
            image: "/images/project_placeholder_1.jpg",
            title: "المحتوى الرئيسي",
            metrics: [
              { value: "450K", label: "مشاهدة" },
              { value: "1.2M", label: "وصول" },
              { value: "85K", label: "تفاعل" }
            ]
          },
          {
            image: "/images/project_placeholder_2.jpg",
            metrics: [
              { value: "320K", label: "مشاهدة" }
            ]
          },
          {
            image: "/images/project_placeholder_3.jpg",
            metrics: [
              { value: "150K", label: "مشاهدة" }
            ]
          }
        ],
        metaPerformance: {
          screenshots: [
            "/images/project_placeholder_1.jpg",
            "/images/project_placeholder_2.jpg",
            "/images/project_placeholder_3.jpg",
            "/images/project_placeholder_1.jpg",
            "/images/project_placeholder_2.jpg",
            "/images/project_placeholder_3.jpg"
          ],
          metrics: [
            { value: "3X", label: "عائد الاستثمار (ROAS)" },
            { value: "+60%", label: "زيادة في التحويلات" },
            { value: "-25%", label: "تكلفة النقرة" }
          ]
        },
        results: {
          heading: "نتائج فاقت التوقعات.",
          metrics: [
            { value: "45%", label: "معدل التفاعل" },
            { value: "4.2M", label: "مشاهدات" },
            { value: "3X", label: "عائد الاستثمار", highlighted: true },
            { value: "+85%", label: "زيادة في التفاعل" },

          ]
        },
        testimonials: [
          {
            quote: "فريق ماركتنج فلاش لم يقدم مجرد أرقام... قدر يفهم تحدياتنا ويحوّلها لنتائج حقيقية.",
            name: "أحمد عبدالله",
            role: "مدير التسويق",
            company: "اسم الشركة",
            image: "/images/project_placeholder_1.jpg"
          },
          {
            quote: "العمل معهم كان نقطة تحول حقيقية لعلامتنا التجارية. احترافية عالية ونتائج ملموسة من اليوم الأول.",
            name: "سارة محمد",
            role: "المدير التنفيذي",
            company: "اسم الشركة",
            image: "/images/project_placeholder_2.jpg"
          }
        ]
      },
      {
        slug: "project-02",
        number: "02",
        client: "Client Name",
        industry: "العقارات الفاخرة",
        category: "التعليم",
        title: "استراتيجية محتوى مرئي لعقارات فاخرة.",
        summary: "استراتيجية بصرية تركز على إبراز التفاصيل الفاخرة لجذب الشريحة المستهدفة.",
        description: "استراتيجية إبداعية ومحتوى مرئي مصمم لبناء حضور أقوى وتحقيق تفاعل أفضل.",
        timeline: "شهرين",
        market: "المملكة العربية السعودية",
        services: ["الاستراتيجية", "المحتوى", "تصوير الفيديو", "تسويق الأداء"],
        result: "+30%",
        image: "/images/project_placeholder_2.jpg",
        ctaText: "شوف دراسة الحالة",
        problem: {
          title: "المشكلة كانت فين؟",
          content: "التصاميم القديمة كانت تفتقر إلى الفخامة المطلوبة لجذب شريحة العملاء المستهدفة في قطاع العقارات الفاخرة.",
        },
        discovery: {
          title: "عرفنا المشكلة إزاي؟",
          insights: [
            { value: "٨٠٪", label: "من الجمهور لم يتفاعل مع الرسائل" },
            { value: "٢x", label: "معدل الارتداد في الموقع" },
          ],
        },
        solutionProcess: {
          headlineLine1: "إزاي",
          headlineLine2: "حليناها؟",
          steps: [
            { number: "01", title: "المشكلة", englishLabel: "Problem", description: "تحديد الفجوة في الهوية البصرية." },
            { number: "02", title: "الفكرة", englishLabel: "Idea", description: "صياغة هوية فخمة تعكس الجودة." },
            { number: "03", title: "الاستراتيجية", englishLabel: "Strategy", description: "تحديد قنوات التواصل الأنسب." },
            { number: "04", title: "التنفيذ", englishLabel: "Execution", description: "إنتاج محتوى مرئي عالي الجودة." },
          ]
        },
        creativeDirections: [
          { number: "01", title: "التوجه الاستراتيجي", description: "إعادة تعريف صورة البراند وبناء اتجاه واضح يسهّل الوصول للهدف." },
          { number: "02", title: "التوجه الإبداعي", description: "خلق لغة بصرية عصرية تعبّر عن شخصية البراند وتخليه أكثر حضورًا." },
          { number: "03", title: "صناعة المحتوى", description: "تركيز المحتوى على إبراز قيمة المنتج وتسليط الضوء على أهم نقاطه." },
          { number: "04", title: "إدارة الحملات", description: "استهداف دقيق للشرائح المناسبة مع تحسين مستمر للأداء والنتائج." }
        ],
        designGallery: [
          { image: "/images/project_placeholder_1.jpg", label: "01" },
          { image: "/images/project_placeholder_2.jpg", label: "02" },
          { image: "/images/project_placeholder_3.jpg", label: "03" },
          { image: "/images/project_placeholder_1.jpg", label: "04" },
          { image: "/images/project_placeholder_2.jpg", label: "05" },
          { image: "/images/project_placeholder_3.jpg", label: "06" }
        ],
        reels: [
          {
            image: "/images/project_placeholder_1.jpg",
            title: "المحتوى الرئيسي",
            metrics: [
              { value: "450K", label: "مشاهدة" },
              { value: "1.2M", label: "وصول" },
              { value: "85K", label: "تفاعل" }
            ]
          },
          {
            image: "/images/project_placeholder_2.jpg",
            metrics: [
              { value: "320K", label: "مشاهدة" }
            ]
          },
          {
            image: "/images/project_placeholder_3.jpg",
            metrics: [
              { value: "150K", label: "مشاهدة" }
            ]
          }
        ],
        metaPerformance: {
          screenshots: [
            "/images/project_placeholder_1.jpg",
            "/images/project_placeholder_2.jpg",
            "/images/project_placeholder_3.jpg",
            "/images/project_placeholder_1.jpg",
            "/images/project_placeholder_2.jpg",
            "/images/project_placeholder_3.jpg"
          ],
          metrics: [
            { value: "3X", label: "عائد الاستثمار (ROAS)" },
            { value: "+60%", label: "زيادة في التحويلات" },
            { value: "-25%", label: "تكلفة النقرة" }
          ]
        },
        results: {
          heading: "نتائج فاقت التوقعات.",
          metrics: [
            { value: "45%", label: "معدل التفاعل" },
            { value: "4.2M", label: "مشاهدات" },
            { value: "3X", label: "عائد الاستثمار", highlighted: true },
            { value: "+85%", label: "زيادة في التفاعل" },

          ]
        },
        testimonials: [
          {
            quote: "فريق ماركتنج فلاش لم يقدم مجرد أرقام... قدر يفهم تحدياتنا ويحوّلها لنتائج حقيقية.",
            name: "أحمد عبدالله",
            role: "مدير التسويق",
            company: "اسم الشركة",
            image: "/images/project_placeholder_1.jpg"
          },
          {
            quote: "العمل معهم كان نقطة تحول حقيقية لعلامتنا التجارية. احترافية عالية ونتائج ملموسة من اليوم الأول.",
            name: "سارة محمد",
            role: "المدير التنفيذي",
            company: "اسم الشركة",
            image: "/images/project_placeholder_2.jpg"
          }
        ]
      },
      {
        slug: "project-03",
        number: "03",
        client: "Client Name",
        industry: "التكنولوجيا المالية",
        category: "التكنولوجيا",
        title: "تسويق بالأداء لتطبيق تكنولوجيا مالية.",
        summary: "زيادة ملحوظة في أعداد المستخدمين من خلال حملات إعلانية دقيقة الاستهداف.",
        description: "حملة مبنية على استراتيجية واضحة وCreative مستمر وتحسين مبني على البيانات.",
        timeline: "٦ أشهر",
        market: "المملكة العربية السعودية",
        services: ["تسويق الأداء", "المحتوى", "التصميم"],
        result: "+60%",
        image: "/images/project_placeholder_3.jpg",
        ctaText: "شوف دراسة الحالة",
        problem: {
          title: "المشكلة كانت فين؟",
          content: "التطبيق كان يعاني من تكلفة استحواذ عالية جدًا للعملاء الجدد، مع نسبة احتفاظ منخفضة بعد التحميل الأول.",
        },
        discovery: {
          title: "عرفنا المشكلة إزاي؟",
          insights: [
            { value: "+١٢٠٪", label: "زيادة في تكلفة النقرة" },
            { value: "١٥٪", label: "فقط نسبة الاستخدام النشط" },
          ],
        },
        solutionProcess: {
          headlineLine1: "إزاي",
          headlineLine2: "حليناها؟",
          steps: [
            { number: "01", title: "المشكلة", englishLabel: "Problem", description: "تحليل رحلة المستخدم بالكامل." },
            { number: "02", title: "الفكرة", englishLabel: "Idea", description: "تبسيط الرسائل التسويقية." },
            { number: "03", title: "الاستراتيجية", englishLabel: "Strategy", description: "إعادة استهداف ذكية ومخصصة." },
            { number: "04", title: "التنفيذ", englishLabel: "Execution", description: "تحسين مستمر بناءً على البيانات." },
          ]
        },
        creativeDirections: [
          { number: "01", title: "التوجه الاستراتيجي", description: "إعادة تعريف صورة البراند وبناء اتجاه واضح يسهّل الوصول للهدف." },
          { number: "02", title: "التوجه الإبداعي", description: "خلق لغة بصرية عصرية تعبّر عن شخصية البراند وتخليه أكثر حضورًا." },
          { number: "03", title: "صناعة المحتوى", description: "تركيز المحتوى على إبراز قيمة المنتج وتسليط الضوء على أهم نقاطه." },
          { number: "04", title: "إدارة الحملات", description: "استهداف دقيق للشرائح المناسبة مع تحسين مستمر للأداء والنتائج." }
        ],
        designGallery: [
          { image: "/images/project_placeholder_1.jpg", label: "01" },
          { image: "/images/project_placeholder_2.jpg", label: "02" },
          { image: "/images/project_placeholder_3.jpg", label: "03" },
          { image: "/images/project_placeholder_1.jpg", label: "04" },
          { image: "/images/project_placeholder_2.jpg", label: "05" },
          { image: "/images/project_placeholder_3.jpg", label: "06" }
        ],
        reels: [
          {
            image: "/images/project_placeholder_1.jpg",
            title: "المحتوى الرئيسي",
            metrics: [
              { value: "450K", label: "مشاهدة" },
              { value: "1.2M", label: "وصول" },
              { value: "85K", label: "تفاعل" }
            ]
          },
          {
            image: "/images/project_placeholder_2.jpg",
            metrics: [
              { value: "320K", label: "مشاهدة" }
            ]
          },
          {
            image: "/images/project_placeholder_3.jpg",
            metrics: [
              { value: "150K", label: "مشاهدة" }
            ]
          }
        ],
        metaPerformance: {
          screenshots: [
            "/images/project_placeholder_1.jpg",
            "/images/project_placeholder_2.jpg",
            "/images/project_placeholder_3.jpg",
            "/images/project_placeholder_1.jpg",
            "/images/project_placeholder_2.jpg",
            "/images/project_placeholder_3.jpg"
          ],
          metrics: [
            { value: "3X", label: "عائد الاستثمار (ROAS)" },
            { value: "+60%", label: "زيادة في التحويلات" },
            { value: "-25%", label: "تكلفة النقرة" }
          ]
        },
        results: {
          heading: "نتائج فاقت التوقعات.",
          metrics: [
            { value: "45%", label: "معدل التفاعل" },
            { value: "4.2M", label: "مشاهدات" },
            { value: "3X", label: "عائد الاستثمار", highlighted: true },
            { value: "+85%", label: "زيادة في التفاعل" },

          ]
        },
        testimonials: [
          {
            quote: "فريق ماركتنج فلاش لم يقدم مجرد أرقام... قدر يفهم تحدياتنا ويحوّلها لنتائج حقيقية.",
            name: "أحمد عبدالله",
            role: "مدير التسويق",
            company: "اسم الشركة",
            image: "/images/project_placeholder_1.jpg"
          },
          {
            quote: "العمل معهم كان نقطة تحول حقيقية لعلامتنا التجارية. احترافية عالية ونتائج ملموسة من اليوم الأول.",
            name: "سارة محمد",
            role: "المدير التنفيذي",
            company: "اسم الشركة",
            image: "/images/project_placeholder_2.jpg"
          }
        ]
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
