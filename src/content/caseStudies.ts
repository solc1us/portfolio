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
          "RESORA supports institutional dormitory operations. As project manager, I led the initial requirements definition and coordinated development across a 12-person team, including me. I continue to review implementations and help the team turn operational needs into software changes.",
        ],
      },
      {
        id: "attendance",
        heading: "Delivering QR attendance",
        paragraphs: [
          "When a time-sensitive need arose, I implemented QR-based attendance myself. I delegated further implementation to the team and shifted to reviewing their work, rather than continuing to own every change.",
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
          "The outcome I can report is an operational platform in active development. This account does not quantify adoption, efficiency gains, or reliability.",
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
          "The platform was used at real events. This describes use in practice, not measured adoption or a quantified effect on event operations.",
        ],
      },
      {
        id: "collaboration",
        heading: "Building as a team",
        paragraphs: [
          "I contributed as a developer in a community-service collaboration with university lecturers. The development team divided the work by module across the frontend and backend. The QR workflow and management features describe the team’s product, not individual features I’m claiming to have built.",
        ],
      },
      {
        id: "system",
        heading: "How the application fits together",
        paragraphs: [
          "The documented frontend uses Next.js and communicates with a Laravel REST API. The system supports mobile attendance through its progressive web app and also provides event management, alumni management, and account approval.",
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
          "I designed, built, and deployed the first release independently. The goal was to give beginners a way to choose what to read next, not to score how well they would understand it.",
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
          "The V1 estimate uses deterministic rules and paper metadata, not a language model or full-text PDFs. The result is a starting point for choosing a paper, not a validated measure of how well someone will understand it.",
          "The linked V1 acceptance record documents release checks at that point in time. It is not a current test run or evidence of user adoption.",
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
          "I’m focusing on one person’s workload, not a general-purpose assistant. The question is whether structured project context can help someone decide what needs attention next. Solyn is in development and has not been released.",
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
          "The project asks how fall detection technology could support elderly care. My contribution begins with understanding stakeholder needs and testing the problem framing before settling on a technical solution.",
        ],
      },
      {
        id: "contribution",
        heading: "From needs to a research direction",
        paragraphs: [
          "My role combines business analysis with engineering exploration. I focus on translating research findings and user needs into requirements that can guide the team’s product direction.",
          "The work is at the research stage. It does not establish detection accuracy, clinical efficacy, or field validation.",
        ],
      },
    ],
  },
};
