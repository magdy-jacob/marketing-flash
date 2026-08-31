import { AboutContent } from "../types";

export const aboutContent: AboutContent = {
  hero: {
    tag: "01 / ABOUT MARKETING FLASH",
    headlineLine1: "Not just",
    headlineLine2: "a marketing agency...",
    headlineLine3: "We build",
    headlineLine4: "brands",
    headlineLine5: "worth",
    headlineLine6: "seeing.",
    description: "We are a team that combines strategy, creativity, and execution to turn ideas into real presence.",
    ctaPrimary: "Get to Know Us",
    ctaPrimaryLink: "#story",
    ctaSecondary: "Contact Us",
    ctaSecondaryLink: "/contact",
  },
  story: {
    chapterLabel: "01 / THE BEGINNING",
    topLabel: "It started with a question.",
    headlineLine1: "Why do some great brands...",
    headlineLine2: "go completely unnoticed?",
    storyLines: [
      "Great product, strong service, people who love what they do...",
      "But the image isn't clear.",
      "The message isn't reaching them.",
      "And the presence doesn't reflect the value."
    ],
    transitionPhrase: "And that's where our story began."
  },
  ourStory: {
    chapterLabel: "02 / OUR STORY",
    title: "Our Story",
    subtitle: "From a small idea... to a team changing presence.",
    paragraph1: "We started because we kept seeing the same problem:\nBrands with potential, ideas, and services worth seeing,\nbut their visual presence fell short of their value.",
    paragraph2: "The question was simple:\nWhy doesn't a good brand always get the spotlight it deserves?",
    paragraph3: "And that's why we created Marketing Flash.",
    paragraph4: "Not an agency that just executes tasks,\nbut a team that understands the problem, builds the idea, translates it into image, video, and content,\nand makes the brand appear the way it truly deserves.",
    brandValue: "Brand Value",
    brandAppearance: "Visual Presence",
    weCloseGap: "We close the gap.",
    transitionPhrase: "But the story didn't just start there...\nWe also think differently."
  },
  journey: {
    title: "Our Journey",
    subtitle: "Every stage changed something in us.",
    milestones: [
      { num: "01", title: "The Beginning", description: "Defining the vision and direction" },
      { num: "02", title: "First Team", description: "Started building our first team" },
      { num: "03", title: "First Projects", description: "Landed our first projects" },
      { num: "04", title: "Expanding Services", description: "Strategy, Content, Design, Video" },
      { num: "05", title: "Building the System", description: "Establishing workflows and processes" },
      { num: "06", title: "Team Growth", description: "New talents and specialties joined" },
      { num: "07", title: "Bigger Projects", description: "Moving on to larger scale projects" },
      { num: "08", title: "New Chapter", description: "Continuing to build something bigger." }
    ],
    transitionPhrase: "The journey grew...\nBut the idea remains the same."
  },
  philosophy: {
    beliefsTitle: "What do we believe in?",
    beliefs: [
      { num: "01", title: "Idea Before Execution", description: "Every decision starts with a clear reason." },
      { num: "02", title: "Creativity Needs Purpose", description: "A strong idea must serve a goal." },
      { num: "03", title: "Small Details Matter", description: "The real difference is often in the details." },
      { num: "04", title: "Result is the Benchmark", description: "In the end, the work must make an impact." }
    ],
    transitionLabel: "04 / WE THINK BEFORE WE DO",
    transitionTitle: "We don't start with design.",
    transitionDescription: "We start with the problem,\nunderstand the audience,\ndefine the goal,\nand then turn the idea into something you can see and feel.",
    process: [
      { num: "01", title: "Ask", description: "What's the problem?" },
      { num: "02", title: "Understand", description: "Who's the audience?" },
      { num: "03", title: "Think", description: "What's the idea?" },
      { num: "04", title: "Execute", description: "How do we deliver it?" }
    ],
    nextChapterPhrase: "And from the idea...\nto what people see."
  },
  capabilities: {
    chapterLabel: "05 / FROM IDEA TO WHAT PEOPLE SEE",
    title: "From Thinking... To Execution",
    subtitle: "Every discipline completes the other.",
    services: [
      { name: "Strategy", description: "We define the direction before we start." },
      { name: "Branding", description: "We build a clear personality for the brand." },
      { name: "Content", description: "We turn the message into something people engage with." },
      { name: "Video", description: "We tell the idea visually." },
      { name: "Design", description: "We make every detail serve the idea." },
      { name: "Performance", description: "We measure, optimize, and scale the impact." }
    ],
    transitionPhrase: "And when the idea is executed right...\nIt starts to make an impact."
  },
  beliefsDark: {
    heading: "What makes us different?",
    statements: [
      { text: "We don't sell a service... ", highlight: "we solve a problem." },
      { text: "We don't just execute... ", highlight: "we share the thinking." },
      { text: "Our goal isn't to be seen... it's to make ", highlight: "people see you." }
    ]
  },
  workTogether: {
    heading: "We work with you... so you reach",
    items: ["CLIENT", "CREATIVE", "STRATEGY", "PRODUCTION", "GROWTH"],
    equals: "=",
    finalResult: "PERFORMANCE"
  },
  results: {
    heading: "The result in numbers.",
    metrics: [
      {
        value: "200%",
        label: "Average ROI",
        highlighted: true,
      },
      {
        value: "4.2M",
        label: "Total Views",
      },
      {
        value: "50+",
        label: "Delivered Projects",
      },
      { value: "4.2M", label: "Views" },
    ],
  },
  memory: {
    statementLine1: "Our goal isn't just to make people see",
    statementLine2: "the brand.",
    highlight: "It's to make them remember it."
  },
  cta: {
    headlineLine1: "Have a project?",
    headlineLine2: "Let's make it happen.",
    buttonText: "Talk to us"
  }
};
