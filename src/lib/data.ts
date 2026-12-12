// Semua teks di file ini adalah placeholder. Ganti dengan data Anda sendiri.

export const profile = {
  name: "Your Name",
  initials: "YN",
  roles: ["Frontend Developer", "UI/UX Designer", "QA Enthusiast"],
  location: "Your City",
  email: "hello@example.com",
  headline: {
    lead: "Turning ideas into",
    accent: "interfaces",
    close: "that feel right.",
  },
  intro:
    "Hi, I'm Your Name. A frontend developer who cares about clean code, thoughtful interfaces, and the small details that make a product feel finished.",
  availability: "Open to work",
};

export const portrait = {
  src: "/profile-placeholder.svg",
  caption: profile.name,
  note: profile.availability,
};

export const socials = [
  { label: "GitHub", href: "https://github.com/yourusername" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const techStack = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Figma",
  "Git",
  "Vitest",
  "Playwright",
];

export const about = {
  paragraphs: [
    "I work at the point where design and implementation meet. That usually means turning a Figma file into a real interface, keeping the spacing honest, and making sure every state is covered.",
    "My background in QA keeps me honest about edge cases: empty data, slow networks, small screens, and keyboard-only use. I test what I build before calling it done.",
  ],
  facts: [
    { label: "Focus", value: "Frontend development, interface design" },
    { label: "Currently", value: "Building portfolio projects" },
    { label: "Location", value: "Your City, Indonesia" },
  ],
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectScreen = {
  src: string;
  caption: string;
  alt: string;
};

export type ProjectLinks = {
  repo?: string;
  live?: string;
};

export type ProjectDetail = {
  year: string;
  timeline: string;
  problem: string[];
  approach: string[];
  outcome: ProjectFeature[];
  lessons: string[];
  features: ProjectFeature[];
  highlights: ProjectFeature[];
  screens: ProjectScreen[];
  links?: ProjectLinks;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  role: string;
  status: "placeholder" | "live";
  href?: string;
  cover: string;
  detail: ProjectDetail;
};

const placeholderScreens: ProjectScreen[] = [
  {
    src: "/projects/screens/screen-home.svg",
    caption: "Home screen placeholder. Replace with a real capture.",
    alt: "Placeholder home screen layout",
  },
  {
    src: "/projects/screens/screen-detail.svg",
    caption: "Detail view placeholder. Replace with a real capture.",
    alt: "Placeholder detail screen layout",
  },
  {
    src: "/projects/screens/screen-states.svg",
    caption: "Empty and error states placeholder.",
    alt: "Placeholder empty state screen layout",
  },
  {
    src: "/projects/screens/screen-list.svg",
    caption: "List and settings placeholder.",
    alt: "Placeholder list screen layout",
  },
];

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "[PROJECT TITLE]",
    summary:
      "One or two sentences about the problem this project solves, who it is for, and what you built.",
    tags: ["React", "TypeScript"],
    role: "[YOUR ROLE]",
    status: "placeholder",
    cover: "/projects/project-one.svg",
    detail: {
      year: "[YEAR]",
      timeline: "[DURATION]",
      problem: [
        "Replace this paragraph with the concrete problem: who ran into it, in what situation, and what they did instead. Keep it to two or three sentences a reader can picture.",
        "Add the constraint that made it hard, such as a deadline, a legacy system, a small screen, or data you could not trust.",
      ],
      approach: [
        "Describe your approach in the order you did it: what you built first, what you cut, and what you deliberately left for later.",
        "Add one decision you would defend if asked, and the trade-off behind it. Trade-offs make a case study believable.",
      ],
      outcome: [
        {
          title: "A complete flow, end to end",
          description:
            "Replace with what a person can now finish in one sitting, from the first screen to the final confirmation.",
        },
        {
          title: "States that explain themselves",
          description:
            "Replace with what the empty, loading, and error states prevent in real use, in plain language.",
        },
        {
          title: "A layout tested on a small screen",
          description:
            "Replace with the specific change you made after testing on a phone, and what it fixed.",
        },
      ],
      lessons: [
        "Replace with the first assumption this project proved wrong, and how you found out.",
        "Replace with the feature you cut, and why leaving it out made the result stronger.",
        "Replace with the one check you now run before calling any interface done.",
      ],
      features: [
        {
          title: "Main flow",
          description:
            "Describe the core screen and the action it is built around. Replace this line with what a visitor actually does here.",
        },
        {
          title: "Empty, loading, and error states",
          description:
            "Describe the empty, loading, error, and offline states you designed, and what the person using it sees in each one.",
        },
        {
          title: "Responsive layout",
          description:
            "Note what changes between a phone and a desktop: navigation, type size, and anything that was removed on small screens.",
        },
        {
          title: "Accessible interactions",
          description:
            "Add the keyboard path, focus order, and labels you tested. Mention any screen reader behaviour worth showing a reviewer.",
        },
      ],
      highlights: [
        {
          title: "Component structure",
          description:
            "Write how components are split and why, naming the shared pieces another developer would reuse first.",
        },
        {
          title: "Data handling",
          description:
            "Describe where state lives, how loading is shown, and what happens when a request fails or returns nothing.",
        },
        {
          title: "Styling system",
          description:
            "Explain the tokens or utility approach behind spacing, colour, and type, with one concrete example.",
        },
        {
          title: "Testing",
          description:
            "Name the tests or manual checks you ran and what they caught. Link a test file once this is a real project.",
        },
      ],
      screens: placeholderScreens,
    },
  },
  {
    slug: "project-two",
    title: "[PROJECT TITLE]",
    summary:
      "Describe the outcome, not the feature list. What changed for the people using it?",
    tags: ["UI Design", "Figma"],
    role: "[YOUR ROLE]",
    status: "placeholder",
    cover: "/projects/project-two.svg",
    detail: {
      year: "[YEAR]",
      timeline: "[DURATION]",
      problem: [
        "Replace this paragraph with the design problem: who was confused, frustrated, or stuck, and what the old interface asked them to do.",
        "Add the research or feedback that proved the problem was real, even if it was only a handful of user sessions.",
      ],
      approach: [
        "Describe the design process here: wireframes, flows, prototypes, and the point where stakeholders changed the direction.",
        "Add one interaction decision people questioned, and how the final version answered it.",
      ],
      outcome: [
        {
          title: "A clearer path to the main action",
          description:
            "Replace with the step you removed or renamed, and what people stopped missing afterwards.",
        },
        {
          title: "Tokens the team can reuse",
          description:
            "Replace with one token that replaced repeated hard-coded values across screens.",
        },
        {
          title: "States covered before handoff",
          description:
            "Replace with the state that was missing in the first pass and how you caught it.",
        },
      ],
      lessons: [
        "Replace with the finding from research that changed the design direction.",
        "Replace with the screen or element you removed, and what its removal taught you.",
        "Replace with the handoff question you now answer in the file before anyone asks.",
      ],
      features: [
        {
          title: "User flow",
          description:
            "Map the path from landing to the main action, and note where people dropped off in the old version.",
        },
        {
          title: "Interface states",
          description:
            "Describe hover, focus, disabled, empty, and error states for the key components, not just the default look.",
        },
        {
          title: "Design tokens",
          description:
            "List the colour, type, and spacing tokens you defined, and how they keep screens consistent as the product grows.",
        },
        {
          title: "Handoff notes",
          description:
            "Add the specs, spacing notes, and assets a developer needs, and how you handled questions during build.",
        },
      ],
      highlights: [
        {
          title: "Research notes",
          description:
            "Summarise what interviews or observation taught you, and which finding changed the design direction.",
        },
        {
          title: "Wireframe to interface",
          description:
            "Show how a rough wireframe became the final screen, and what was removed along the way.",
        },
        {
          title: "Token setup",
          description:
            "Explain why tokens were introduced, and give one example of a token replacing a repeated hard-coded value.",
        },
        {
          title: "Prototype",
          description:
            "Link or describe the clickable prototype, what it covered, and what testing it revealed.",
        },
      ],
      screens: placeholderScreens,
    },
  },
  {
    slug: "project-three",
    title: "[PROJECT TITLE]",
    summary:
      "Add the part you are proud of: the tricky interaction, the performance win, or the test suite behind it.",
    tags: ["QA", "Playwright"],
    role: "[YOUR ROLE]",
    status: "placeholder",
    cover: "/projects/project-three.svg",
    detail: {
      year: "[YEAR]",
      timeline: "[DURATION]",
      problem: [
        "Replace this paragraph with the quality problem: what shipped broken, what slipped through review, and who felt it.",
        "Add how often it happened or how it was found, if you have a real number from your own notes.",
      ],
      approach: [
        "Describe your testing approach: what you automated, what stayed manual, and where you drew the line.",
        "Add how failures are reported now, so a regression is obvious in minutes rather than days.",
      ],
      outcome: [
        {
          title: "Failures that show their evidence",
          description:
            "Replace with what a failing check attaches now, and how much faster debugging became.",
        },
        {
          title: "Past bugs locked in as tests",
          description:
            "Replace with one regression test that came from a real bug report, and what it protects.",
        },
        {
          title: "A suite a new developer can run",
          description:
            "Replace with the setup steps you documented, and the first-run time on a clean machine.",
        },
      ],
      lessons: [
        "Replace with the test that looked valuable but kept proving nothing, and what you did about it.",
        "Replace with the flake or environment problem that cost the most time here.",
        "Replace with the coverage gap you still accept, and what you would test next with another week.",
      ],
      features: [
        {
          title: "Test scenarios",
          description:
            "List the critical paths you covered, starting with the one that would hurt most if it broke silently.",
        },
        {
          title: "Automated checks",
          description:
            "Describe the automated checks you wrote, the tools used, and one flaky or valuable test worth mentioning.",
        },
        {
          title: "Regression coverage",
          description:
            "Explain how past bugs became permanent tests, so the same failure cannot return unnoticed.",
        },
        {
          title: "Bug reports",
          description:
            "Show how a report is written here: steps, expected and actual behaviour, and what evidence gets attached.",
        },
      ],
      highlights: [
        {
          title: "Test data",
          description:
            "Write how test data is created and cleaned up, and the seeding problem that wasted the most time.",
        },
        {
          title: "CI feedback",
          description:
            "Describe how long the suite takes, when it runs, and what a developer sees when a check fails.",
        },
        {
          title: "Failure reporting",
          description:
            "Explain the screenshots, traces, or logs attached to a failure, and how that shortened debugging.",
        },
        {
          title: "Coverage gaps",
          description:
            "Be honest about what is not covered yet, and what you would test next with another week.",
        },
      ],
      screens: placeholderScreens,
    },
  },
];

export type AdjacentProjects = {
  previous: Project;
  next: Project;
};

export function getAdjacentProjects(slug: string): AdjacentProjects {
  const index = projects.findIndex((project) => project.slug === slug);
  const current = index === -1 ? 0 : index;
  const previous =
    projects[(current - 1 + projects.length) % projects.length];
  const next = projects[(current + 1) % projects.length];
  return { previous, next };
}

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "[ROLE]",
    company: "[COMPANY]",
    period: "[YEAR] - [YEAR]",
    points: [
      "Add one line about what you owned and the result it produced.",
      "Add one line about the tools or decisions you are proud of.",
    ],
  },
  {
    role: "[ROLE]",
    company: "[COMPANY]",
    period: "[YEAR] - [YEAR]",
    points: [
      "Add one line about the scope of the work.",
      "Add one line about how the work was measured.",
    ],
  },
];
