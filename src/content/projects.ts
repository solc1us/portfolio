type EvidenceView = {
  kind:
    | "product"
    | "workflow"
    | "engineering"
    | "development"
    | "research"
    | "approach";
  label: string;
  state: "actual" | "simplified";
  description: string;
};

export type ProjectSlug =
  "resora" | "alumni-attendance" | "deepread" | "solyn" | "fall-detection";

export type Project = {
  slug: ProjectSlug;
  title: string;
  shortTitle?: string;
  accent: string;
  subtitle: string;
  role: string;
  status: string;
  summary: string;
  views: readonly EvidenceView[];
  vision?: string;
};

export const projects: readonly Project[] = [
  {
    slug: "resora",
    title: "RESORA",
    accent: "#a9c1a3",
    subtitle: "Dormitory management platform",
    role: "Project Manager & Engineering Contributor",
    status: "Operational · Active development",
    summary:
      "I lead the iterative development of a dormitory management platform while contributing to requirements, technical decisions, and delivery.",
    views: [
      {
        kind: "workflow",
        label: "QR attendance delivery",
        state: "actual",
        description:
          "I implemented QR-based attendance when a time-sensitive need arose. I then delegated further implementation and shifted to reviewing the team’s work.",
      },
    ],
  },
  {
    slug: "alumni-attendance",
    title: "Alumni Event & Attendance System",
    shortTitle: "Alumni Attendance",
    accent: "#a0b9ce",
    subtitle: "QR-based event attendance and alumni engagement",
    role: "Software Developer (collaborative project)",
    status: "Used at real events (owner-reported)",
    summary:
      "I contributed to a platform for alumni events, QR-based attendance, and engagement. Our team divided the work by module across the frontend and backend.",
    views: [],
  },
  {
    slug: "deepread",
    title: "DeepRead",
    accent: "#d1ba95",
    subtitle: "Academic reading and paper discovery",
    role: "Independent Software Engineer",
    status: "V1 deployed · Further development possible",
    summary:
      "I built DeepRead to help beginners discover open-access papers based on estimated reading difficulty, so they can start with more approachable research.",
    views: [
      {
        kind: "product",
        label: "Product",
        state: "actual",
        description:
          "In V1, readers can search and filter papers, track reading progress, bookmark papers, and keep private notes. Difficulty is an estimate based on paper metadata, not a validated measure of comprehension.",
      },
      {
        kind: "engineering",
        label: "Engineering",
        state: "simplified",
        description:
          "The browser uses a same-origin Next.js proxy to reach the Express/tRPC API, which accesses PostgreSQL through Prisma. Separately, admins trigger OpenAlex metadata ingestion for processing and rule-based difficulty classification.",
      },
    ],
  },
  {
    slug: "solyn",
    title: "Solyn",
    accent: "#b6a9d4",
    subtitle: "AI-powered personal work management assistant",
    role: "Product Creator & Software Engineer",
    status: "In development · Not released",
    summary:
      "I’m exploring conversational assistance for people juggling scattered tasks, project context, and competing deadlines.",
    views: [],
    vision:
      "The long-term goal is to help people organize their responsibilities through structured project context, conversational planning, and a clearer view of their workload across projects.",
  },
  {
    slug: "fall-detection",
    title: "Fall Detection",
    accent: "#caa49b",
    subtitle: "Assistive technology research for elderly care",
    role: "Business Analyst & Engineering Contributor",
    status: "Research stage",
    summary:
      "I focus on understanding user needs and validating the problem as our team explores how fall detection technology could support elderly care.",
    views: [],
  },
];

export function projectPath(slug: Project["slug"]) {
  return `/work/${slug}/`;
}
