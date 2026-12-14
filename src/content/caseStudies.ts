import type { ProjectSlug } from "./projects";

export type CaseStudy = {
  context: string;
  introduction: string;
  milestone?: { label: string; value: string; date?: string };
  stack?: readonly string[];
  sections: readonly {
    id: string;
    heading: string;
    paragraphs: readonly string[];
    workflow?: true;
    showResult?: true;
  }[];
  links?: readonly { label: string; href: string }[];
};

export const caseStudies: Record<ProjectSlug, CaseStudy> = {
  resora: {
    context: "Institutional dormitory operations · 12-member team",
    introduction:
      "RESORA helps a dormitory coordinate events, record attendance, and share internal announcements. I lead development and connect the dormitory’s operating needs to the work we ship.",
    milestone: { label: "Period", value: "September 2026 – Present" },
    stack: [
      "Next.js",
      "TypeScript",
      "Express",
      "tRPC",
      "Drizzle",
      "PostgreSQL",
      "Better Auth",
    ],
    sections: [
      {
        id: "requirements",
        heading: "Turning operating needs into requirements",
        workflow: true,
        paragraphs: [
          "I led initial requirement definition and continue to turn staff needs into work the team can deliver in small iterations. Using Agile practices, I coordinate technical decisions, review implementations, and contribute code when delivery calls for it.",
        ],
      },
      {
        id: "attendance",
        heading: "Delivery and handoff for QR attendance",
        paragraphs: [
          "I built the initial QR attendance workflow to meet a time-sensitive need. Once it was in place, I delegated ongoing development and reviewed the team’s changes.",
        ],
      },
      {
        id: "system",
        heading: "Clear boundaries for a growing system",
        paragraphs: [
          "The backend separates identity, events, committee, attendance, and broadcast into modules. Next.js handles the web experience, while the Express/tRPC backend handles application operations; Drizzle connects the backend to PostgreSQL.",
          "I provisioned VPS infrastructure, worked on Vercel deployments, and maintained separate development and production environments so the team could continue improving an operational product.",
        ],
      },
    ],
    links: [
      {
        label: "Source code",
        href: "https://github.com/Tel-U-Dormitory/resora",
      },
      {
        label: "Architecture notes",
        href: "https://github.com/Tel-U-Dormitory/resora/blob/main/docs/architecture.md",
      },
    ],
  },
  "alumni-attendance": {
    context:
      "University community-service collaboration for Pondok Pesantren Al-Falah, Nagreg",
    introduction:
      "Our team built a platform for organizers to manage alumni events and record attendance at the door. I contributed to the Next.js frontend and Laravel backend, with work spanning QR check-in, data modeling, access, and reporting.",
    stack: ["Next.js", "Laravel", "Laravel Sanctum"],
    sections: [
      {
        id: "events",
        heading: "A dependable check-in at the door",
        workflow: true,
        paragraphs: [
          "I built QR generation and scanning so organizers could record attendance during an event. The workflow checks the credential’s active period and expiration, verifies it belongs to the event, and prevents duplicate attendance.",
        ],
      },
      {
        id: "records",
        heading: "From scan to usable records",
        paragraphs: [
          "I designed REST APIs and relational models for alumni, events, QR credentials, attendance, and reporting. I used Laravel Sanctum for authentication and role-based authorization to distinguish what administrators and alumni could do.",
          "I automated attendance recaps and report filters so administrators could find records immediately instead of reconciling them by hand.",
        ],
      },
    ],
  },
  deepread: {
    context: "Independent product design, engineering, and deployment",
    introduction:
      "I designed, built, and deployed DeepRead so students could find approachable open-access research and keep track of what they read. V1 supports paper search and filters, reading progress, bookmarks, and private notes.",
    milestone: {
      label: "V1 release",
      value: "24 July 2026",
      date: "2026-07-24",
    },
    stack: [
      "Next.js",
      "Express",
      "tRPC",
      "Better Auth",
      "PostgreSQL",
      "Prisma",
      "OpenAlex API",
      "TypeScript",
    ],
    sections: [
      {
        id: "ingestion-performance",
        heading: "Taking the wait out of ingestion",
        showResult: true,
        workflow: true,
        paragraphs: [
          "Instead of writing one paper at a time, the pipeline saves up to eight independent papers concurrently. The cap controls the write workload; validation and classification are separate steps.",
        ],
      },
      {
        id: "system",
        heading: "Two paths through the system",
        paragraphs: [
          "Reader requests reach the Express/tRPC API through the Next.js proxy and access PostgreSQL through Prisma. Separately, administrators trigger ingestion from OpenAlex. The pipeline validates metadata and open-access information, handles duplicates, saves papers, and logs the results.",
        ],
      },
      {
        id: "difficulty",
        heading: "An estimate readers can use",
        paragraphs: [
          "Fixed rules estimate difficulty from paper metadata. Incomplete or low-confidence records can be held for review before publication. The estimate helps readers choose a paper; it doesn’t measure their comprehension.",
        ],
      },
    ],
    links: [
      {
        label: "Live application",
        href: "https://deepread-academic.vercel.app/",
      },
      { label: "Source code", href: "https://github.com/solc1us/deepread" },
      {
        label: "V1 release record",
        href: "https://github.com/solc1us/deepread/blob/main/docs/release.md",
      },
      {
        label: "V1 acceptance record",
        href: "https://github.com/solc1us/deepread/blob/main/docs/final-acceptance.md",
      },
    ],
  },
  solyn: {
    context: "Independent product in development",
    introduction:
      "I’m building Solyn for people whose work is spread across several projects. It brings structured project notes and an AI conversation together so users can ask about their own work without repeatedly switching screens.",
    sections: [
      {
        id: "context",
        heading: "Keep the conversation close to the work",
        paragraphs: [
          "Users can organize project workspaces, keep structured notes, and return to saved conversations. The assistant can retrieve relevant notes, and a project-scoped conversation keeps that retrieval within the active project. Main Chat also lets users rename and delete past conversations.",
        ],
      },
      {
        id: "review",
        heading: "A draft isn’t a saved note",
        paragraphs: [
          "I designed the workflow so the assistant proposes changes without writing to project notes on its own. A user can edit a draft, review where it belongs, and explicitly confirm before saving it.",
        ],
        workflow: true,
      },
    ],
    links: [{ label: "Source code", href: "https://github.com/solc1us/solyn" }],
  },
  julpa: {
    context: "Collaborative applied AI research",
    introduction:
      "JULPA is a proposed AI-assisted monitoring system for older adults, focused on fall detection and incident management.",
    sections: [
      {
        id: "needs",
        heading: "Start with the care workflow",
        paragraphs: [
          "My contribution begins with user-needs research and checking that the team is solving the right problem. I translate that work into requirements, help shape the product and system design, and contribute to engineering exploration and problem validation.",
        ],
      },
      {
        id: "concept",
        heading: "A core independent of its integrations",
        workflow: true,
        paragraphs: [
          "The design keeps AI and incident management separate from the devices supplying video and the channels sending alerts. That lets us start with a webcam and web alerts without tying the software to one hardware vendor.",
        ],
      },
    ],
  },
};
