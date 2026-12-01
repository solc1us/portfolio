import type { ProjectSlug } from "./projects";

export type CaseStudy = {
  context: string;
  milestone?: { label: string; value: string; date?: string };
  sections: readonly {
    id: string;
    heading: string;
    paragraphs: readonly string[];
    diagram?: "deepread-system";
    points?: readonly string[];
  }[];
  links?: readonly { label: string; href: string }[];
};

export const caseStudies: Record<ProjectSlug, CaseStudy> = {
  resora: {
    context: "Institutional dormitory operations · 12-person team",
    milestone: { label: "Period", value: "September 2026 – Present" },
    sections: [
      {
        id: "requirements",
        heading: "From operations to requirements",
        paragraphs: [
          "I led the initial requirements work and coordinated development across a 12-person team. I continue to review changes against the dormitory’s operating needs.",
        ],
      },
      {
        id: "attendance",
        heading: "Delivering QR attendance",
        paragraphs: [
          "When a time-sensitive need arose, I implemented QR-based attendance myself. I handed further implementation to the team and reviewed their changes.",
        ],
        points: [
          "Implement the initial workflow",
          "Delegate further implementation",
          "Review the team’s changes",
        ],
      },
      {
        id: "delivery",
        heading: "Improving a system in use",
        paragraphs: [
          "I set up infrastructure and took part in deployments. The project has development and production environments, and I coordinate ongoing changes while the platform supports operations.",
        ],
      },
    ],
  },
  "alumni-attendance": {
    context:
      "University community-service collaboration for Pondok Pesantren Al-Falah, Nagreg",
    sections: [
      {
        id: "events",
        heading: "Checking in at alumni events",
        paragraphs: [
          "The platform supports event organizers who need to record attendance and maintain alumni information. Its event workflow generates QR codes and scans them with a camera; the system validates check-ins and prevents duplicate records.",
        ],
      },
      {
        id: "collaboration",
        heading: "Building as a team",
        paragraphs: [
          "I worked with university lecturers on the community-service project. We divided development by module across the frontend and backend.",
        ],
      },
      {
        id: "system",
        heading: "How the application fits together",
        paragraphs: [
          "The Next.js frontend communicates with a Laravel REST API. The team built a progressive web app for mobile check-ins and added event management, alumni management, and account approval.",
        ],
      },
    ],
    links: [
      {
        label: "Frontend repository",
        href: "https://github.com/ppalfalah/fe-presensi-event-alumni",
      },
      {
        label: "Backend repository",
        href: "https://github.com/ppalfalah/presensi-event-backend",
      },
    ],
  },
  deepread: {
    context: "Independent product design, engineering, and deployment",
    milestone: {
      label: "V1 release",
      value: "24 July 2026",
      date: "2026-07-24",
    },
    sections: [
      {
        id: "overview",
        heading: "Finding a place to start",
        paragraphs: [
          "I designed, built, and deployed the first release independently.",
          "In V1, readers can search and filter papers, track reading progress, bookmark papers, and keep private notes.",
        ],
      },
      {
        id: "system",
        heading: "Behind the system",
        diagram: "deepread-system",
        paragraphs: [
          "The browser uses a same-origin Next.js proxy to reach the Express/tRPC API, which accesses PostgreSQL through Prisma. Separately, admins trigger OpenAlex metadata ingestion. Incoming records are deduplicated, and low-quality or ambiguous records can be routed for review.",
        ],
      },
      {
        id: "difficulty",
        heading: "What the estimate can tell you",
        paragraphs: [
          "V1 applies fixed rules to paper metadata to give readers a starting point for choosing a paper. The estimate describes the paper’s likely difficulty; it doesn’t measure a reader’s comprehension.",
        ],
      },
    ],
    links: [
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
    context: "Independent product exploration",
    sections: [
      {
        id: "problem",
        heading: "When work loses its context",
        paragraphs: [
          "Solyn started with a familiar problem: tasks, project context, and deadlines can be scattered across places. I’m exploring whether a conversational interface can make it easier to organize responsibilities and recover relevant context without moving between several screens.",
        ],
      },
      {
        id: "direction",
        heading: "Narrowing the problem",
        paragraphs: [
          "I’m focusing on one person’s workload: can the context from their projects help them decide what needs attention next?",
        ],
      },
    ],
  },
  "fall-detection": {
    context: "Collaborative research for a competition",
    sections: [
      {
        id: "framing",
        heading: "Framing the care problem",
        paragraphs: [
          "The project asks how fall detection technology could support elderly care. I look at what stakeholders need before the team chooses a technical approach.",
        ],
      },
      {
        id: "contribution",
        heading: "From needs to a research direction",
        paragraphs: [
          "I translate research findings into requirements that guide what the team explores next.",
        ],
      },
    ],
  },
};
