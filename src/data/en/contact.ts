import { ContactContent } from "../types";

export const contactContent: ContactContent = {
  hero: {
    titleLine1: "Have an idea?",
    titleLine2: "Let's make it",
    titleLine3: "start right.",
    description: "From the very first thought to the finest detail, we're here to understand your needs and turn your idea into a clear step.",
    ctaPrimary: "Contact Us Now",
    ctaPrimaryLink: "https://wa.me/123456789", // Using a placeholder since no shared config found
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
      { label: "Instagram", icon: "instagram", url: "https://instagram.com/marketingflash" },
      { label: "Facebook", icon: "facebook", url: "https://facebook.com/marketingflash" },
      { label: "TikTok", icon: "tiktok", url: "https://tiktok.com/@marketingflash" },
      { label: "YouTube", icon: "youtube", url: "https://youtube.com/marketingflash" }
    ],
    rightHeading: "Don't like forms? No worries.",
    rightSubheading: "Reach out to us the way you prefer.",
    details: [
      { label: "Email", value: "hello@marketingflash.com", icon: "email", url: "mailto:hello@marketingflash.com" },
      { label: "Phone", value: "+20 100 000 0000", icon: "phone", url: "tel:+201000000000" },
      { label: "WhatsApp", value: "+20 100 000 0000", icon: "whatsapp", url: "https://wa.me/201000000000" }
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
};
