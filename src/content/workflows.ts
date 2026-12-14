import type { ProjectSlug } from "./projects";

export type WorkflowNode = { label: string; detail: string; emphasis?: true };
type Lane = { label?: string; nodes: readonly WorkflowNode[] };

type Workflow = {
  caption: string;
  layout: "loop" | "turn" | "lanes" | "modular";
  lanes: readonly Lane[];
  feedback?: string;
  handoff?: string;
};

export const workflows: Record<ProjectSlug, Workflow> = {
  resora: {
    caption: "My iterative delivery approach · Simplified",
    layout: "loop",
    lanes: [
      {
        nodes: [
          { label: "Map", detail: "Stakeholder needs and requirements" },
          { label: "Plan", detail: "Scope, priorities, and implementation" },
          {
            label: "Delegate",
            detail: "Distribute work and establish ownership",
          },
          { label: "Monitor", detail: "Follow up on progress and blockers" },
          {
            label: "Review",
            detail: "Check quality and alignment with requirements",
          },
          {
            label: "Iterate",
            detail: "Use feedback to guide the next delivery",
            emphasis: true,
          },
        ],
      },
    ],
    feedback: "Iteration feeds back into mapping for the next cycle.",
  },
  "alumni-attendance": {
    caption: "QR attendance workflow · Simplified",
    layout: "turn",
    lanes: [
      {
        nodes: [
          {
            label: "Generate event QR",
            detail: "Create the event’s check-in credential",
          },
          { label: "Scan on mobile", detail: "Read the QR code with a camera" },
          {
            label: "Validate",
            detail: "Check the QR credential and its event",
          },
          {
            label: "Check timing",
            detail: "Check the active period and expiration",
          },
          { label: "Prevent duplicates", detail: "Check for prior attendance" },
          {
            label: "Record or reject",
            detail: "Record a valid check-in; reject when a check fails",
            emphasis: true,
          },
        ],
      },
    ],
  },
  deepread: {
    caption: "OpenAlex to publication · Simplified",
    layout: "lanes",
    lanes: [
      {
        label: "Ingestion",
        nodes: [
          { label: "Fetch metadata", detail: "Retrieve records from OpenAlex" },
          { label: "Validate", detail: "Check metadata and open access" },
          {
            label: "Deduplicate",
            detail: "Filter duplicates in the batch and database",
          },
          {
            label: "Save papers",
            detail: "Up to eight concurrent saves; papers enter pending",
            emphasis: true,
          },
        ],
      },
      {
        label: "Classification",
        nodes: [
          {
            label: "Estimate difficulty",
            detail: "Apply rules to paper metadata",
          },
          {
            label: "Set status",
            detail: "Publish, flag for quality review, or reject",
            emphasis: true,
          },
        ],
      },
    ],
    handoff: "An admin starts classification separately on saved records.",
  },
  solyn: {
    caption: "AI-assisted note creation · Implemented workflow",
    layout: "lanes",
    lanes: [
      {
        label: "Conversation",
        nodes: [
          { label: "User request", detail: "Ask for a note in chat" },
          {
            label: "AI proposal",
            detail: "Prepare an editable draft, not a saved note",
          },
        ],
      },
      {
        label: "User control",
        nodes: [
          {
            label: "Review or edit",
            detail: "Check the content and destination",
          },
          {
            label: "Explicit confirmation",
            detail: "The user decides whether to save",
            emphasis: true,
          },
          {
            label: "Save note",
            detail: "Add the confirmed note to project knowledge",
          },
        ],
      },
    ],
    handoff: "The draft passes to the user, not directly to project storage.",
  },
  julpa: {
    caption: "Proposed architecture · Not implemented",
    layout: "modular",
    lanes: [
      {
        label: "Video input",
        nodes: [
          { label: "Webcam", detail: "Initial proposal" },
          { label: "CCTV and IP cameras", detail: "Planned integrations" },
        ],
      },
      {
        label: "Core software",
        nodes: [
          {
            label: "JULPA Core",
            detail: "AI and incident management",
            emphasis: true,
          },
        ],
      },
      {
        label: "Notification",
        nodes: [
          { label: "Web alert", detail: "Initial proposal" },
          { label: "WhatsApp Call", detail: "Planned integration" },
        ],
      },
    ],
  },
};
