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
    accent: "#91B6E5",
    subtitle: "Dormitory management platform",
    role: "Project Manager & Engineering Contributor",
    status: "Operational · Active development",
    summary:
      "I lead the team building RESORA and help turn the dormitory’s day-to-day needs into software changes.",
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
    accent: "#89CFC8",
    subtitle: "QR-based event attendance and alumni engagement",
    role: "Software Developer (collaborative project)",
    status: "Used at real-world events",
    summary:
      "Our team built a platform for event organizers to check in attendees with QR codes and manage alumni records. I contributed as a developer.",
    views: [],
  },
  {
    slug: "deepread",
    title: "DeepRead",
    accent: "#d1ba95",
    subtitle: "Academic reading and paper discovery",
    role: "Independent Software Engineer",
    status: "V1 deployed",
    summary:
      "I built DeepRead to help beginners discover open-access papers based on estimated reading difficulty, so they can start with more approachable research.",
    views: [
      {
        kind: "product",
        label: "Product",
        state: "actual",
        description:
          "Readers can filter papers by estimated difficulty, bookmark them, track their reading, and keep private notes. The estimate uses paper metadata.",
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
    status: "In development",
    summary:
      "I’m exploring conversational assistance for people juggling scattered tasks, project context, and competing deadlines.",
    views: [],
    vision:
      "I want Solyn to bring tasks and project context into one place so people can plan through conversation and see what needs attention across projects.",
  },
  {
    slug: "fall-detection",
    title: "Fall Detection",
    accent: "#caa49b",
    subtitle: "Assistive technology research for elderly care",
    role: "Business Analyst & Engineering Contributor",
    status: "Research stage",
    summary:
      "Our team is exploring how fall detection could support older adults. I study stakeholder needs and use them to define the requirements.",
    views: [],
  },
];

export function projectPath(slug: Project["slug"]) {
  return `/work/${slug}/`;
}
