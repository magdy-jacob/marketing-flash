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
        slug: "project-01",
        number: "01",
        client: "Client Name",
        industry: "Healthcare",
        category: "Healthcare",
        title: "Rebuilding a Digital Identity for Healthcare.",
        summary: "An integrated strategic journey transforming the brand into a more modern and clear experience.",
        description: "An integrated project including design, photography, and content creation to improve brand presence and engagement.",
        timeline: "3 Months",
        market: "Saudi Arabia",
        services: ["Branding", "Design", "Content", "Videography"],
        result: "+45%",
        image: "/images/project_placeholder_1.jpg",
        ctaText: "View Case Study",
        problem: {
          title: "Where was the problem?",
          content: "There was a clear gap between the quality of the service provided and the mental image of the brand among the target audience. The content did not reflect the true value of the brand.",
        },
        discovery: {
          title: "How did we discover the problem?",
          insights: [
            { value: "65%", label: "Decrease in engagement compared to competitors" },
            { value: "3x", label: "Customer Acquisition Cost" },
          ],
        },
        solutionProcess: {
          headlineLine1: "How did we",
          headlineLine2: "solve it?",
          steps: [
            { number: "01", title: "Problem", englishLabel: "Problem", description: "In-depth analysis of current challenges." },
            { number: "02", title: "Idea", englishLabel: "Idea", description: "Developing a new creative concept." },
            { number: "03", title: "Strategy", englishLabel: "Strategy", description: "An integrated action plan for execution." },
            { number: "04", title: "Execution", englishLabel: "Execution", description: "Launching the campaign and monitoring performance." },
          ]
        },
        creativeDirections: [
          { number: "01", title: "Strategic Direction", description: "Redefining the brand image and building a clear direction to reach the goal." },
          { number: "02", title: "Creative Direction", description: "Creating a modern visual language that expresses the brand's personality." },
          { number: "03", title: "Content Creation", description: "Focusing content on highlighting product value and key points." },
          { number: "04", title: "Campaign Management", description: "Precise targeting of appropriate segments with continuous performance optimization." }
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
            title: "Main Content",
            metrics: [
              { value: "450K", label: "Views" },
              { value: "1.2M", label: "Reach" },
              { value: "85K", label: "Engagement" }
            ]
          },
          {
            image: "/images/project_placeholder_2.jpg",
            metrics: [
              { value: "320K", label: "Views" }
            ]
          },
          {
            image: "/images/project_placeholder_3.jpg",
            metrics: [
              { value: "150K", label: "Views" }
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
            { value: "3X", label: "ROAS" },
            { value: "+60%", label: "Conversion Increase" },
            { value: "-25%", label: "CPC" }
          ]
        },
        results: {
          heading: "Results beyond expectations.",
          metrics: [
            { value: "50+", label: "Projects" },
            { value: "4.2M", label: "Views" },
            { value: "+85%", label: "Engagement Increase" },
            { value: "3X", label: "Return" }
          ]

        },
        testimonials: [
          {
            quote: "The Marketing Flash team didn't just provide numbers... they understood our challenges and turned them into real results.",
            name: "Ahmed Abdullah",
            role: "Marketing Director",
            company: "Company Name",
            image: "/images/project_placeholder_1.jpg"
          },
          {
            quote: "Working with them was a real turning point for our brand. High professionalism and tangible results from day one.",
            name: "Sarah Mohammed",
            role: "CEO",
            company: "Company Name",
            image: "/images/project_placeholder_2.jpg"
          }
        ]
      },
      {
        slug: "project-02",
        number: "02",
        client: "Client Name",
        industry: "Luxury Real Estate",
        category: "Education",
        title: "Visual Content Strategy for Luxury Real Estate.",
        summary: "A visual strategy focused on highlighting luxurious details to attract the target audience.",
        description: "Creative strategy and visual content designed to build a stronger presence and achieve better engagement.",
        timeline: "2 Months",
        market: "Saudi Arabia",
        services: ["Strategy", "Content", "Video", "Performance"],
        result: "+30%",
        image: "/images/project_placeholder_2.jpg",
        ctaText: "View Case Study",
        problem: {
          title: "Where was the problem?",
          content: "The old designs lacked the luxury required to attract the target customer segment in the luxury real estate sector.",
        },
        discovery: {
          title: "How did we discover the problem?",
          insights: [
            { value: "80%", label: "of the audience did not interact with messages" },
            { value: "2x", label: "Bounce rate on the website" },
          ],
        },
        solutionProcess: {
          headlineLine1: "How did we",
          headlineLine2: "solve it?",
          steps: [
            { number: "01", title: "Problem", englishLabel: "Problem", description: "Identifying the gap in visual identity." },
            { number: "02", title: "Idea", englishLabel: "Idea", description: "Crafting a luxurious identity that reflects quality." },
            { number: "03", title: "Strategy", englishLabel: "Strategy", description: "Determining the most appropriate communication channels." },
            { number: "04", title: "Execution", englishLabel: "Execution", description: "Producing high-quality visual content." },
          ]
        },
        creativeDirections: [
          { number: "01", title: "Strategic Direction", description: "Redefining the brand image and building a clear direction to reach the goal." },
          { number: "02", title: "Creative Direction", description: "Creating a modern visual language that expresses the brand's personality." },
          { number: "03", title: "Content Creation", description: "Focusing content on highlighting product value and key points." },
          { number: "04", title: "Campaign Management", description: "Precise targeting of appropriate segments with continuous performance optimization." }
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
            title: "Main Content",
            metrics: [
              { value: "450K", label: "Views" },
              { value: "1.2M", label: "Reach" },
              { value: "85K", label: "Engagement" }
            ]
          },
          {
            image: "/images/project_placeholder_2.jpg",
            metrics: [
              { value: "320K", label: "Views" }
            ]
          },
          {
            image: "/images/project_placeholder_3.jpg",
            metrics: [
              { value: "150K", label: "Views" }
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
            { value: "3X", label: "ROAS" },
            { value: "+60%", label: "Conversion Increase" },
            { value: "-25%", label: "CPC" }
          ]
        },
        results: {
          heading: "Results beyond expectations.",
          metrics: [
            { value: "50+", label: "Projects" },
            { value: "4.2M", label: "Views" },
            { value: "+85%", label: "Engagement Increase" },
            { value: "3X", label: "Return" }
          ]

        },
        testimonials: [
          {
            quote: "The Marketing Flash team didn't just provide numbers... they understood our challenges and turned them into real results.",
            name: "Ahmed Abdullah",
            role: "Marketing Director",
            company: "Company Name",
            image: "/images/project_placeholder_1.jpg"
          },
          {
            quote: "Working with them was a real turning point for our brand. High professionalism and tangible results from day one.",
            name: "Sarah Mohammed",
            role: "CEO",
            company: "Company Name",
            image: "/images/project_placeholder_2.jpg"
          }
        ]
      },
      {
        slug: "project-03",
        number: "03",
        client: "Client Name",
        industry: "Financial Technology",
        category: "Technology",
        title: "Performance Marketing for a FinTech App.",
        summary: "Significant increase in user numbers through precisely targeted advertising campaigns.",
        description: "A campaign built on clear strategy, continuous creative, and data-driven optimization.",
        timeline: "6 Months",
        market: "Saudi Arabia",
        services: ["Performance", "Content", "Design"],
        result: "+60%",
        image: "/images/project_placeholder_3.jpg",
        ctaText: "View Case Study",
        problem: {
          title: "Where was the problem?",
          content: "The application suffered from a very high acquisition cost for new customers, with a low retention rate after the first download.",
        },
        discovery: {
          title: "How did we discover the problem?",
          insights: [
            { value: "+120%", label: "Increase in Cost Per Click" },
            { value: "15%", label: "Active usage rate only" },
          ],
        },
        solutionProcess: {
          headlineLine1: "How did we",
          headlineLine2: "solve it?",
          steps: [
            { number: "01", title: "Problem", englishLabel: "Problem", description: "Analyzing the entire user journey." },
            { number: "02", title: "Idea", englishLabel: "Idea", description: "Simplifying marketing messages." },
            { number: "03", title: "Strategy", englishLabel: "Strategy", description: "Smart and personalized retargeting." },
            { number: "04", title: "Execution", englishLabel: "Execution", description: "Continuous optimization based on data." },
          ]
        },
        creativeDirections: [
          { number: "01", title: "Strategic Direction", description: "Redefining the brand image and building a clear direction to reach the goal." },
          { number: "02", title: "Creative Direction", description: "Creating a modern visual language that expresses the brand's personality." },
          { number: "03", title: "Content Creation", description: "Focusing content on highlighting product value and key points." },
          { number: "04", title: "Campaign Management", description: "Precise targeting of appropriate segments with continuous performance optimization." }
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
            title: "Main Content",
            metrics: [
              { value: "450K", label: "Views" },
              { value: "1.2M", label: "Reach" },
              { value: "85K", label: "Engagement" }
            ]
          },
          {
            image: "/images/project_placeholder_2.jpg",
            metrics: [
              { value: "320K", label: "Views" }
            ]
          },
          {
            image: "/images/project_placeholder_3.jpg",
            metrics: [
              { value: "150K", label: "Views" }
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
            { value: "3X", label: "ROAS" },
            { value: "+60%", label: "Conversion Increase" },
            { value: "-25%", label: "CPC" }
          ]
        },
        results: {
          heading: "Results beyond expectations.",
          metrics: [
            { value: "50+", label: "Projects" },
            { value: "4.2M", label: "Views" },
            { value: "+85%", label: "Engagement Increase" },
            { value: "3X", label: "Return" }
          ]
        },
        testimonials: [
          {
            quote: "The Marketing Flash team didn't just provide numbers... they understood our challenges and turned them into real results.",
            name: "Ahmed Abdullah",
            role: "Marketing Director",
            company: "Company Name",
            image: "/images/project_placeholder_1.jpg"
          },
          {
            quote: "Working with them was a real turning point for our brand. High professionalism and tangible results from day one.",
            name: "Sarah Mohammed",
            role: "CEO",
            company: "Company Name",
            image: "/images/project_placeholder_2.jpg"
          }
        ]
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
