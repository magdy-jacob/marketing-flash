export type Locale = "ar" | "en";

export type NavigationContent = Record<Locale, NavigationContentData>;

export interface NavigationContentData {
  logo: string;
  links: {
    name: string;
    href: string;
  }[];
  cta: string;
}

export type FooterContent = Record<Locale, FooterContentData>;

export interface FooterContentData {
  logo: string;
  description: string;
  links: {
    name: string;
    href: string;
  }[];
  copyright: string;
}

export type HomeContent = Record<Locale, HomeContentData>;

export interface HomeContentData {
  hero: {
    tag: string;
    titleTop: string;
    titleBottom: string;
    description: string;
    cta: string;
    stats: {
      stat1Value: string;
      stat1Label: string;
      stat2Value: string;
      stat2Label: string;
    };
  };
  intro: {
    titleLine1: string;
    titleLine2: string;
    subtext: string;
    cta: string;
  };
  statement: {
    label: string;
    lineWhite: string;
    lineOrange: string;
  };
  howWeThink: {
    title: string;
    subtitle: string;
    stages: {
      num: string;
      title: string;
      description: string;
      active: boolean;
    }[];
  };
  services: {
    headlineTop: string;
    headlineBottom: string;
    description: string;
    items: {
      id: string;
      title: string;
      description: string;
    }[];
  };
  work: {
    headline: string;
    projects: {
      id: string;
      title: string;
      category: string;
      image: string;
    }[];
  };
  team: {
    headlineMain: string;
    headlineSub: string;
    members: {
      id: string;
      name: string;
      role: string;
      image: string;
    }[];
  };
  stats: {
    heading: string;
    metrics: {
      value: string;
      label: string;
      highlighted?: boolean;
    }[];
  };
  finalStatement: {
    line1: string;
    line2: string;
    line3: string;
    line4: string;
  };
  cta: {
    headlineLine1: string;
    headlineLine2: string;
    buttonText: string;
    buttonLink: string;
  };
}

export type AboutContent = Record<Locale, AboutContentData>;

export interface AboutContentData {
  hero: {
    tag: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineLine3: string;
    headlineLine4: string;
    headlineLine5: string;
    headlineLine6: string;
    description: string;
    ctaPrimary: string;
    ctaPrimaryLink: string;
    ctaSecondary: string;
    ctaSecondaryLink: string;
  };
  story: {
    chapterLabel: string;
    topLabel: string;
    headlineLine1: string;
    headlineLine2: string;
    storyLines: string[];
    transitionPhrase: string;
  };
  ourStory: {
    chapterLabel: string;
    title: string;
    subtitle: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    paragraph4: string;
    brandValue: string;
    brandAppearance: string;
    weCloseGap: string;
    transitionPhrase: string;
  };
  journey: {
    title: string;
    subtitle: string;
    milestones: {
      num: string;
      title: string;
      description: string;
    }[];
    transitionPhrase: string;
  };
  philosophy: {
    beliefsTitle: string;
    beliefs: {
      num: string;
      title: string;
      description: string;
    }[];
    transitionLabel: string;
    transitionTitle: string;
    transitionDescription: string;
    process: {
      num: string;
      title: string;
      description: string;
    }[];
    nextChapterPhrase: string;
  };
  capabilities: {
    chapterLabel: string;
    title: string;
    subtitle: string;
    services: {
      name: string;
      description: string;
    }[];
    transitionPhrase: string;
  };
  beliefsDark: {
    heading: string;
    statements: {
      text: string;
      highlight: string;
    }[];
  };
  workTogether: {
    heading: string;
    items: string[];
    equals: string;
    finalResult: string;
  };
  results: {
    heading: string;
    metrics: {
      value: string;
      label: string;
      highlighted?: boolean;
    }[];
  };
  memory: {
    statementLine1: string;
    statementLine2: string;
    highlight: string;
  };
  cta: {
    headlineLine1: string;
    headlineLine2: string;
    buttonText: string;
  };
}

export type ContactContent = Record<Locale, ContactContentData>;

export interface ContactContentData {
  hero: {
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    description: string;
    ctaPrimary: string;
    ctaPrimaryLink: string;
    ctaSecondary: string;
    ctaSecondaryLink: string;
  };
  beforeWeTalk: {
    titleLine1: string;
    titleLine2: string;
    descriptionLine1: string;
  };
  inquiry: {
    stepsTitles: string[];
    step1: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
    };
    step2: {
      title: string;
      goals: string[];
      detailsLabel: string;
      detailsPlaceholder: string;
    };
    step3: {
      title: string;
      primaryServices: string[];
      supportingServices: string[];
    };
    step4: {
      title: string;
      websiteLabel: string;
      websitePlaceholder: string;
      socialLabel: string;
      socialPlaceholder: string;
      industryLabel: string;
      industryPlaceholder: string;
      descriptionLabel: string;
      descriptionPlaceholder: string;
    };
    step5: {
      title: string;
      timelineLabel: string;
      timelineOptions: string[];
      budgetLabel: string;
      budgetOptions: string[];
    };
    step6: {
      title: string;
      preferredContactLabel: string;
      contactOptions: string[];
      notesLabel: string;
      notesPlaceholder: string;
    };
    navigation: {
      next: string;
      back: string;
      submit: string;
    };
    validation: {
      required: string;
      invalidEmail: string;
      selectOneOption: string;
    };
    success: {
      title: string;
      message: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
  };
  process: {
    steps: {
      num: string;
      title: string;
    }[];
  };
  contactInfo: {
    leftHeading: string;
    leftSubheading: string;
    socials: {
      label: string;
      icon: "instagram" | "facebook" | "tiktok" | "youtube";
      url: string;
    }[];
    rightHeading: string;
    rightSubheading: string;
    details: {
      label: string;
      value: string;
      icon: "email" | "phone" | "whatsapp" | "location";
      url: string;
    }[];
  };
  faq: {
    chapterLabel: string;
    title: string;
    questions: {
      q: string;
      a: string;
    }[];
  };
  closingMessage: {
    line1: string;
    line2: string;
    highlight: string;
  };
}

export interface WorkProcessStep {
  number: string;
  title: string;
  englishLabel: string;
  description?: string;
}

export interface CreativeDirection {
  number: string;
  title: string;
  description: string;
}

export interface DesignGalleryItem {
  image: string;
  label?: string;
  alt?: string;
}

export interface ReelItem {
  image: string;
  title?: string;
  metrics?: {
    value: string;
    label: string;
  }[];
}

export interface MetaPerformance {
  screenshots: string[];
  metrics?: {
    value: string;
    label: string;
  }[];
}

export interface Testimonial {
  quote: string;
  image?: string;
  name: string;
  role: string;
  company: string;
  logo?: string;
}

export interface ProcessContent {
  headlineLine1: string;
  headlineLine2: string;
  steps: WorkProcessStep[];
  transition?: string;
}

export interface BrandSystemNode {
  number: string;
  title: string;
  description?: string;
}

export interface WorkProject {
  slug: string;
  number: string;
  client: string;
  clientLogo?: string;
  industry: string;
  category: string;
  title: string;
  summary: string;
  description: string;
  timeline: string;
  market: string;
  services: string[];
  result?: string;
  image: string;
  ctaText: string;
  problem: {
    title: string;
    content: string;
    image?: string;
  };
  discovery: {
    title: string;
    insights: {
      value: string;
      label: string;
    }[];
  };
  solutionProcess: ProcessContent;
  creativeDirections?: CreativeDirection[];
  designGallery?: DesignGalleryItem[];
  reels?: ReelItem[];
  metaPerformance?: MetaPerformance;
  results?: {
    heading: string;
    metrics: {
      value: string;
      label: string;
      highlighted?: boolean;
    }[];
  };
  testimonials?: Testimonial[];
}

export type WorkContent = Record<Locale, WorkContentData>;

export interface WorkContentData {
  hero: {
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    description: string;
    ctaPrimary: string;
    ctaPrimaryLink: string;
    ctaSecondary: string;
    ctaSecondaryLink: string;
    image: string;
  };
  processAfterPublishing: ProcessContent;
  brandSystem: {
    heading: string;
    centerLabel: string;
    nodes: BrandSystemNode[];
  };
  selectedWork: {
    headingLine1: string;
    headingLine2: string;
    projects: WorkProject[];
  };
  results: {
    heading: string;
    metrics: {
      value: string;
      label: string;
      highlighted?: boolean;
    }[];
  };
  statement: {
    heading: string;
    highlight: string;
    description: string;
  };
}
