type EvidenceView = {
  kind: "product" | "workflow" | "engineering" | "development" | "concept";
  label: string;
  description: string;
};

export type ProjectSlug =
  "resora" | "alumni-attendance" | "deepread" | "solyn" | "julpa";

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
  result?: { value: string; label: string; context: string };
};

export const projects: readonly Project[] = [
  {
    slug: "resora",
    title: "RESORA",
    accent: "#91B6E5",
    subtitle: "Dormitory management platform",
    role: "Project Manager & Engineering Contributor",
    status: "Operational · Active Development",
    summary:
      "I lead a 12-member team building software for dormitory operations, from defining requirements to reviewing and deploying changes.",
    views: [
      {
        kind: "workflow",
        label: "Delivery approach",
        description:
          "I used this approach on QR attendance: I built the first workflow, handed off ongoing development, and reviewed the team’s changes.",
      },
    ],
  },
  {
    slug: "alumni-attendance",
    title: "Alumni Event & Attendance System",
    shortTitle: "Alumni Attendance",
    accent: "#89CFC8",
    subtitle: "QR-based event attendance and alumni engagement",
    role: "Full-Stack Developer",
    status: "Used at real-world events",
    summary:
      "I designed APIs and data models and built QR check-in and reporting workflows for a platform our team delivered for alumni events.",
    views: [
      {
        kind: "workflow",
        label: "From check-in to attendance recap",
        description:
          "The system checks whether a QR credential is active, unexpired, and valid for the event. It prevents duplicate attendance and makes check-ins available in filtered reports.",
      },
    ],
  },
  {
    slug: "deepread",
    title: "DeepRead",
    accent: "#d1ba95",
    subtitle: "Academic reading and paper discovery",
    role: "Independent Software Engineer",
    status: "V1 deployed",
    result: {
      value: "68%",
      label: "less ingestion time",
      context: "DeepRead ingestion benchmark",
    },
    summary:
      "I built DeepRead to help students find approachable open-access papers and keep track of their reading.",
    views: [
      {
        kind: "engineering",
        label: "Engineering",
        description:
          "Bounded concurrency lets the write stage save up to eight papers in parallel without running the rest of the pipeline concurrently.",
      },
      {
        kind: "product",
        label: "Product",
        description:
          "Readers can filter papers by estimated difficulty, bookmark them, track their reading, and keep private notes. The estimate uses paper metadata.",
      },
    ],
  },
  {
    slug: "solyn",
    title: "Solyn",
    accent: "#b6a9d4",
    subtitle: "Personal AI workspace for project knowledge",
    role: "Product Creator & Software Engineer",
    status: "In development · Not released",
    summary:
      "I’m building a workspace where people can ask questions about their project notes and pick up saved conversations without switching screens.",
    views: [
      {
        kind: "development",
        label: "You decide what gets saved",
        description:
          "Solyn prepares an editable note draft. The user reviews it and explicitly confirms before it is saved to the project.",
      },
    ],
    vision:
      "I’m exploring daily briefings, reminders, and automated prioritization to help people decide what needs attention across projects.",
  },
  {
    slug: "julpa",
    title: "JULPA",
    accent: "#caa49b",
    subtitle: "Jaga Usia Lanjut melalui Pemantauan dan Asistensi",
    role: "Business Analyst & Engineering Contributor",
    status: "Research & Design · In Development",
    summary:
      "JULPA is a proposed monitoring system for older adults. I research care needs and translate them into requirements for fall detection and incident management.",
    views: [
      {
        kind: "concept",
        label: "Proposed system concept",
        description:
          "The concept keeps the AI and incident-management core independent of cameras and alert channels.",
      },
    ],
  },
];

export function projectPath(slug: Project["slug"]) {
  return `/work/${slug}/`;
}
