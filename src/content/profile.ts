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

type Experience = {
  period: string;
  role: string;
  organization: string;
  projectSlug?: string;
};

export const experience: readonly Experience[] = [
  {
    period: "Sep 2026 – Present",
    role: "Project Manager",
    organization: "RESORA",
    projectSlug: "resora",
  },
  {
    period: "Feb – Jun 2026",
    role: "Practicum Assistant of OOP",
    organization: "Informatics Lab, Telkom University",
  },
  {
    period: "Sep 2025 – Jul 2026",
    role: "Lead of Media Division",
    organization: "Senior Residents 13",
  },
  {
    period: "2024 – Present",
    role: "Bachelor’s degree program in Software Engineering",
    organization: "Telkom University",
  },
  {
    period: "Jan 2023 – Aug 2024",
    role: "Lead of Music Division",
    organization: "Fire Community",
  },
  {
    period: "Sep 2019 – Aug 2024",
    role: "Lead of Community Cell",
    organization: "Fire Community",
  },
];
