import { WorkContent } from "../types";

export const workContent: WorkContent = {
  hero: {
    titleLine1: "From Thinking...",
    titleLine2: "To Execution...",
    titleLine3: "To Result.",
    description: "From analyzing the idea to the final outcome, we build every step on a solid foundation so creativity transforms from mere form into real impact.",
    ctaPrimary: "Start your project",
    ctaPrimaryLink: "/contact",
    ctaSecondary: "Contact us",
    ctaSecondaryLink: "/contact",
    image: "/images/work_hero.jpg",
  },
  brandSystem: {
    heading: "An integrated system for true partnership.",
    centerLabel: "Brand",
    nodes: [
      { number: "01", title: "Identity", description: "Builds the personality" },
      { number: "02", title: "Strategy", description: "Defines the direction" },
      { number: "03", title: "Content", description: "Tells the story" },
      { number: "04", title: "Performance", description: "Measures & scales impact" },
    ],
  },
  processAfterPublishing: {
    headlineLine1: "We don't just create content...",
    headlineLine2: "We watch what happens next.",
    steps: [
      {
        number: "01",
        title: "Publish",
        englishLabel: "Traffic Generation",
        description: "Reach the right audience with our content.",
      },
      {
        number: "02",
        title: "Analyze",
        englishLabel: "Conversion Optimization",
        description: "Understand how people interacted.",
      },
      {
        number: "03",
        title: "Learn",
        englishLabel: "Customer Retention",
        description: "Extract lessons and data-driven decisions.",
      },
      {
        number: "04",
        title: "Grow",
        englishLabel: "Scalable Growth",
        description: "Repeat what worked and scale the impact.",
      },
    ],
    transition: "And what we do... we can measure.",
  },
  selectedWork: {
    headingLine1: "Our work.. is the success stories",
    headingLine2: "we take pride in.",
    projects: [
      {
        number: "01",
        client: "Client Name",
        category: "Healthcare",
        title: "Rebuilding a Digital Identity for Healthcare.",
        description: "An integrated project including design, photography, and content creation to improve brand presence and engagement.",
        services: ["Branding", "Design", "Content", "Videography"],
        result: "+45%",
        image: "/images/project_placeholder_1.jpg",
        caseStudyLink: "/work/project-01",
        ctaText: "View Case Study",
      },
      {
        number: "02",
        client: "Client Name",
        category: "Education",
        title: "Visual Content Strategy for Luxury Real Estate.",
        description: "Creative strategy and visual content designed to build a stronger presence and achieve better engagement.",
        services: ["Strategy", "Content", "Video", "Performance"],
        result: "+30%",
        image: "/images/project_placeholder_2.jpg",
        caseStudyLink: "/work/project-02",
        ctaText: "View Case Study",
      },
      {
        number: "03",
        client: "Client Name",
        category: "Technology",
        title: "Performance Marketing for a FinTech App.",
        description: "A campaign built on clear strategy, continuous creative, and data-driven optimization.",
        services: ["Performance", "Content", "Design"],
        result: "+60%",
        image: "/images/project_placeholder_3.jpg",
        caseStudyLink: "/work/project-03",
        ctaText: "View Case Study",
      }
    ],
  },
  results: {
    heading: "We grew... but we still work with the same spirit",
    metrics: [
      { value: "50+", label: "Projects" },
      { value: "4.2M", label: "Views" },
      { value: "+85%", label: "Engagement Increase" },
      { value: "3X", label: "Return" }
    ],
  },
  statement: {
    heading: "We are not",
    highlight: "the cheapest option.",
    description: "We invest time and effort to understand your business and provide real solutions that achieve tangible results, not just quick designs that end when the project ends.",
  },
};
