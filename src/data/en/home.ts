import { HomeContent } from "../types";

export const homeContent: HomeContent = {
  hero: {
    tag: "Creative Digital Agency",
    titleTop: "We are a creative",
    titleBottom: "digital agency",
    description:
      "We offer development, design, and consulting services for clients who value the highest levels of quality and service for their commercial and residential projects.",
    cta: "Explore Studio",
    stats: {
      stat1Value: "2900+",
      stat1Label: "Completed Projects",
      stat2Value: "100+",
      stat2Label: "Awards Won",
    },
  },
  intro: {
    titleLine1: "Many brands are good...",
    titleLine2: "But no one notices.",
    subtext: "Standing out is not a luxury, it's a necessity for survival. Our mission is to make your brand clear, impactful, and impossible to ignore in a crowded market.",
    cta: "And here we start"
  },
  statement: {
    label: "You need",
    lineWhite: "A moment where thinking transforms...",
    lineOrange: "Into something people notice."
  },
  howWeThink: {
    title: "How We Think?",
    subtitle: "A methodology starting from deep understanding to unforgettable impact.",
    stages: [
      {
        num: "01",
        title: "We Ask",
        description: "We dive deep into your world to understand true roots and challenges.",
        active: false,
      },
      {
        num: "02",
        title: "We Understand",
        description: "We analyze the market and build your strategic vision clearly.",
        active: false,
      },
      {
        num: "03",
        title: "We Think",
        description: "We invent unconventional creative solutions that make a difference.",
        active: false,
      },
      {
        num: "04",
        title: "We Transform",
        description: "We transform ideas into a real impact that is seen and noticed.",
        active: true,
      },
    ],
  },
  services: {
    headlineTop: "From Thinking...",
    headlineBottom: "To Execution.",
    description: "An integrated system covering all aspects of your digital and creative presence.",
    items: [
      {
        id: "strategy",
        title: "Strategy",
        description: "Well-thought-out plans building a strong foundation for your brand.",
      },
      {
        id: "identity",
        title: "Brand Identity",
        description: "A unique visual design expressing your brand's essence.",
      },
      {
        id: "content",
        title: "Content Creation",
        description: "Stories and messages connecting deeply with your audience.",
      },
      {
        id: "design",
        title: "Design & Creativity",
        description: "Attractive visuals creating a clear difference.",
      },
      {
        id: "video",
        title: "Video Production",
        description: "Dynamic visual storytelling at the highest quality.",
      },
      {
        id: "marketing",
        title: "Performance & Marketing",
        description: "Targeted campaigns achieving measurable results.",
      },
    ],
  },
  work: {
    headline: "What have we changed?",
    projects: [
      {
        id: "ofoq",
        title: "Ofoq Project",
        category: "Visual Identity Development",
        image: "/images/project_ofoq.jpg",
      },
      {
        id: "nova",
        title: "Nova Health",
        category: "Digital Marketing Campaign",
        image: "/images/project_nova_health.jpg",
      },
      {
        id: "hodor",
        title: "Hodor App",
        category: "UX/UI Design",
        image: "/images/project_hodor.jpg",
      },
    ],
  },
  team: {
    headlineMain: "Behind every idea... there are people who love creating it",
    headlineSub: "An outstanding team with great experience",
    members: [
      {
        id: "sara",
        name: "Sara Ahmed",
        role: "Creative Director",
        image: "/images/team_01.jpg",
      },
      {
        id: "mohamed",
        name: "Mohamed Kamal",
        role: "Strategy Director",
        image: "/images/team_02.jpg",
      },
      {
        id: "karim",
        name: "Karim Hassan",
        role: "Senior Designer",
        image: "/images/team_03.jpg",
      },
      {
        id: "nour",
        name: "Nour El-Abd",
        role: "Digital Marketing Manager",
        image: "/images/team_1.jpg",
      },
      {
        id: "ahmed",
        name: "Ahmed Tarek",
        role: "Frontend Developer",
        image: "/images/team_2.jpg",
      },
      {
        id: "layla",
        name: "Layla Mahmoud",
        role: "Content Creator",
        image: "/images/team_3.jpg",
      },
    ],
  },
  stats: {
    heading: "The result in numbers.",
    metrics: [
      { value: "50+", label: "Projects" },
      { value: "4.2M", label: "Views" },
      { value: "+85%", label: "Engagement Increase" },
      { value: "3X", label: "Return" }
    ],
  },
  finalStatement: {
    line1: "Our goal isn't just to make people",
    line2: "see the brand.",
    line3: "Our goal is to make them",
    line4: "remember it.",
  },
  cta: {
    headlineLine1: "Have a project?",
    headlineLine2: "Let's get started.",
    buttonText: "Contact Us",
    buttonLink: "/contact",
  },
};
