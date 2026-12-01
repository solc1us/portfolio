import type { ProjectSlug } from "./projects";

export const profile = {
  name: "Jeremy Marcelino",
  title: "Software Engineer",
  tagline: "Building software with a product mindset.",
  introduction:
    "I enjoy understanding the problem, designing the system, and turning ideas into useful products — from interfaces and application logic to deployment and iteration.",
} as const;

export const contactLinks: readonly { label: string; href: string }[] = [
  { label: "GitHub", href: "https://github.com/solc1us" },
];

export const engineeringStages: readonly {
  id: string;
  title: string;
  description: string;
  projects: readonly { slug: ProjectSlug; context: string }[];
}[] = [
  {
    id: "understand",
    title: "Understand",
    description:
      "Clarify the problem, stakeholder needs, and requirements before choosing a solution.",
    projects: [
      {
        slug: "resora",
        context: "Defining requirements for dormitory operations",
      },
      {
        slug: "fall-detection",
        context: "Framing the problem before choosing technology",
      },
    ],
  },
  {
    id: "design",
    title: "Design",
    description:
      "Translate needs into product decisions and structured systems.",
    projects: [
      {
        slug: "resora",
        context:
          "Turning requirements into work the team could implement and review",
      },
      {
        slug: "deepread",
        context: "Designing paper discovery around estimated difficulty",
      },
      {
        slug: "solyn",
        context: "Exploring a conversational approach to managing work",
      },
    ],
  },
  {
    id: "engineer",
    title: "Engineer",
    description:
      "Connect interfaces, application logic, data, and integrations.",
    projects: [
      {
        slug: "alumni-attendance",
        context: "Working across a collaborative frontend and backend build",
      },
      {
        slug: "deepread",
        context: "Connecting the web app, API, and paper metadata",
      },
    ],
  },
  {
    id: "deliver",
    title: "Deliver & Evolve",
    description: "Review, deploy, and improve software through iteration.",
    projects: [
      {
        slug: "resora",
        context: "Coordinating changes while the platform is in use",
      },
      {
        slug: "deepread",
        context: "Deploying and documenting the first release",
      },
    ],
  },
];

type Experience = {
  period: string;
  role: string;
  organization: string;
  summary: string;
  projectSlug?: ProjectSlug;
};

export const experience: readonly Experience[] = [
  {
    period: "Sep 2026 – Present",
    role: "Project Manager",
    organization: "RESORA",
    summary:
      "I lead a 12-member team, coordinate requirements and iterative delivery, and contribute to engineering and infrastructure as needed.",
    projectSlug: "resora",
  },
  {
    period: "Feb – Jun 2026",
    role: "Practicum Assistant of OOP",
    organization: "Informatics Lab, Telkom University",
    summary:
      "I guided 30+ students in weekly labs, helping them understand object-oriented programming and resolve implementation problems.",
  },
  {
    period: "Sep 2025 – Jul 2026",
    role: "Lead of Media Division",
    organization: "Senior Residents 13",
    summary:
      "I led a nine-member team in managing social media and internal documentation, producing communications for major dormitory events, and supporting resident coordination.",
  },
  {
    period: "2024 – Present",
    role: "Bachelor’s degree program in Software Engineering",
    organization: "Telkom University",
    summary: "2024 cohort. My studies focus on software engineering.",
  },
  {
    period: "Jan 2023 – Aug 2024",
    role: "Lead of Music Division",
    organization: "Fire Community",
    summary:
      "Developed work programs and beginner training resources, and helped deliver events across divisions.",
  },
  {
    period: "Sep 2019 – Aug 2024",
    role: "Lead of Community Cell",
    organization: "Fire Community",
    summary:
      "Led regular activities and facilitated group and individual mentoring for a seven-member group.",
  },
];
