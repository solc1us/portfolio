import type { ProjectSlug } from "./projects";

export const profile = {
  name: "Jeremy Marcelino",
  title: "Software Engineer",
  tagline: "Building software with a product mindset.",
} as const;

export const contactLinks: readonly { label: string; href: string }[] = [
  { label: "GitHub", href: "https://github.com/solc1us" },
];

export const engineeringStages = [
  {
    id: "understand",
    title: "Understand",
    description:
      "Find out who needs the software, what gets in their way, and what a useful outcome would look like.",
  },
  {
    id: "design",
    title: "Design",
    description:
      "Map the workflow, decide what belongs in the first release, and give the system room to change.",
  },
  {
    id: "engineer",
    title: "Engineer",
    description:
      "Connect the interface, application logic, and data so each part supports the way people use the product.",
  },
  {
    id: "deliver",
    title: "Deliver",
    description:
      "Review and deploy changes, then use what happens in practice to decide what to improve next.",
  },
] as const;

type Experience = {
  period: string;
  start: string;
  end?: string;
  trackLabel: string;
  role: string;
  organization: string;
  summary: string;
  projectSlug?: ProjectSlug;
};

export const experience: readonly Experience[] = [
  {
    period: "Sep 2026 – Present",
    start: "2026-09",
    trackLabel: "RESORA",
    role: "Project Manager",
    organization: "RESORA",
    summary:
      "I lead a 12-member team, coordinate requirements and iterative delivery, and contribute to engineering and infrastructure as needed.",
    projectSlug: "resora",
  },
  {
    period: "Feb – Jun 2026",
    start: "2026-02",
    end: "2026-06",
    trackLabel: "Teaching",
    role: "Object-Oriented Programming Lab Assistant",
    organization: "Informatics Lab, Telkom University",
    summary:
      "I guided 30+ students in weekly labs, helping them understand object-oriented programming and resolve implementation problems.",
  },
  {
    period: "Sep 2025 – Jul 2026",
    start: "2025-09",
    end: "2026-07",
    trackLabel: "Media",
    role: "Media Division Lead",
    organization: "Senior Residents 13",
    summary:
      "I led a nine-member team in managing social media and internal documentation, producing communications for major dormitory events, and supporting resident coordination.",
  },
  {
    period: "2024 – Present",
    start: "2024",
    trackLabel: "University",
    role: "Bachelor’s degree program in Software Engineering",
    organization: "Telkom University",
    summary: "2024 cohort.",
  },
  {
    period: "Jan 2023 – Aug 2024",
    start: "2023-01",
    end: "2024-08",
    trackLabel: "Music",
    role: "Music Division Lead",
    organization: "Fire Community",
    summary:
      "Developed work programs and beginner training resources, and helped deliver events across divisions.",
  },
  {
    period: "Sep 2019 – Aug 2024",
    start: "2019-09",
    end: "2024-08",
    trackLabel: "Mentoring",
    role: "Community Cell Lead",
    organization: "Fire Community",
    summary:
      "Led regular activities and facilitated group and individual mentoring for a seven-member group.",
  },
];
