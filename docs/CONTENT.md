# Portfolio Content Specification

Version 0.3 · English public copy · Owner-supplied facts and repository documentation

This file is the factual source of truth, not a page layout. Public copy is a draft that may be tightened without changing meaning. Do not publish internal TODOs, unsupported claims, or example imagery as real evidence. Status is as reported during discovery, not a live health check. Reconfirm before release.

## 1. Identity

| Field | Value |
|---|---|
| Name | Jeremy Marcelino |
| Public title | Software Engineer |
| Positioning | Product-minded software engineering |
| Education | Bachelor's degree program in Software Engineering, Telkom University |
| Cohort | 2024 |
| Technical interest | Software engineering, full-stack systems, and product development |
| Website language | English |
| GitHub | https://github.com/solc1us |

**Hero:** Jeremy Marcelino. / Software Engineer.

**Supporting line:** Building software with a product mindset.

**Introduction:** I approach software engineering as more than implementation. I enjoy understanding the problem, designing the system, and turning ideas into useful products — from interfaces and application logic to deployment and iteration.

**About / extended copy:** I'm a Software Engineering student at Telkom University with experience in independent full-stack development, collaborative software projects, and technical project management. I'm interested in how requirements, architecture, and engineering decisions come together to shape a product that works for real people.

Tone: first person, concrete, confident but not inflated. Avoid repeated slogans, grandiose claims, irrelevant hobbies, or generic personality descriptions. Do not imply a completed degree or a full-time employment history.

## 2. My Projects

Public order: RESORA → Alumni Event & Attendance System → DeepRead → Solyn → Fall Detection. No public tier labels. All get a summary and case-study route; evidence and length vary naturally. Each index item carries the name, short description, role, and status. Each detail page uses an appropriate subset of overview, problem, my role, approach, engineering decisions, evidence, status/outcome, and reflection. Never fill empty sections with invented prose.

### 01 — RESORA (`resora`)

- Display title: RESORA
- Subtitle: Dormitory management platform
- Role: Project Manager & Engineering Contributor
- Period: September 2026 – Present
- Context: institutional dormitory operations; 12-person team including the owner.
- Status: Operational · Active development
- Summary: Leading the iterative development of a dormitory management platform while contributing to requirements, technical decisions, and delivery.

**Case-study introduction:** RESORA is a dormitory management platform developed to support institutional operations. As Project Manager of a 12-member team, I lead requirements engineering, coordinate development, review implementations, and contribute directly to engineering and infrastructure when needed.

**My contribution:**
- Led initial requirements engineering and requirement definition; review team implementation and guide development.
- Implemented QR-based attendance personally when a time-sensitive need arose; subsequently delegated further implementation and shifted to review.
- Participated in engineering alongside project management while supporting a developing team.
- Set up infrastructure and participated in server/Vercel deployments; development and production environments exist.
- Coordinate ongoing development using an iterative/agile approach while the product is in use.

**Narrative focus:** requirements to implementation, balancing delivery urgency with delegation, and maintaining development alongside an operational system. Do not infer Scrum ceremonies, CI/CD, deployment topology, number of users, uptime, efficiency gains, or team-wide work as personal authorship.

**Evidence to collect:** approved screenshots of key workflows, redacted requirements examples, QR attendance flow, development/production delivery diagram after validation, and optionally a sanitized team/process artifact. Exact tech stack, organization display name, links and permission for public assets: owner confirmation required. A workflow/delivery view is more appropriate than a fabricated system stack diagram.

### 02 — Alumni Event & Attendance System (`alumni-attendance`)

- Display title: Alumni Event & Attendance System
- Short index label: Alumni Attendance
- Subtitle: QR-based event attendance and alumni engagement
- Role: Software Developer (collaborative project)
- Context: university community-service collaboration with lecturers for Pondok Pesantren Al-Falah, Nagreg; formal program name and dates not yet confirmed.
- Status: Used at real-world events (public label; use confirmed by owner)
- Summary: Contributed to a full-stack platform supporting alumni events, QR-based attendance, and engagement.

**Case-study introduction:** As part of a community-service initiative, I contributed to a web-based alumni event and attendance system. The development team divided work by module across frontend and backend, and the system has been used at real events.

**Product capabilities, not personal claims:** QR generation and camera scanning, attendance validation and duplicate prevention, event and alumni management, account approval, engagement mapping, authentication and PWA support. Repository documentation also describes notification/broadcast capabilities.

**Engineering context:** Next.js, React, TypeScript, Tailwind, TanStack Query, Laravel REST API, Sanctum, MySQL/MariaDB as documented production database, PWA, PHPUnit and Playwright tooling. Backend README says Laravel 11 but `composer.json` specifies `^12.0`; use Laravel 12 only if version is shown, or simply Laravel. Tooling presence is not proof of passing tests.

**Narrative focus:** collaborative full-stack delivery for an external community, mobile event workflow, and translating operational requirements into software. The owner contributed as part of a developer team; exact modules, decisions, dates and release responsibilities must be confirmed before claiming them. No invented attendance numbers or impact metrics.

**Evidence to collect:** redacted mobile scanner/admin screenshots, approved event documentation, verified contribution list and sanitized flow diagram. Do not expose alumni names, account information, QR tokens, attendance records, or photos without permission.

Sources:
- https://github.com/ppalfalah/fe-presensi-event-alumni
- https://github.com/ppalfalah/presensi-event-backend
- https://github.com/ppalfalah/presensi-event-backend/blob/main/composer.json

### 03 — DeepRead (`deepread`)

- Subtitle: Academic reading and paper discovery
- Role: Independent Software Engineer
- Context: personal project, developed independently from initial concept to latest development release.
- Status: V1 deployed
- Documented V1 release: 24 July 2026
- Summary: Helping beginners discover academic papers at an approachable estimated difficulty.

**Case-study introduction:** Getting into academic reading can be difficult when beginners don't know where to start. I built DeepRead to help readers discover open-access papers based on their estimated difficulty, so they can begin with approachable research rather than being discouraged by material that is too advanced.

**My contribution:** independent product design and end-to-end development, including discovery, implementation and deployment. The public V1 documents describe paper search/filtering, reading progress, bookmarks and private notes, OpenAlex metadata ingestion, a deterministic rule-based difficulty classifier, quality review, deduplication and admin workflows.

**Engineering narrative:** explain the metadata-only classification and its limitations; how low-quality or ambiguous data is routed for review; how frontend, API, authentication, and database responsibilities are separated. Difficulty is an estimate, not a validated measure of comprehension. The classifier is not an LLM. Do not claim full-text PDF ingestion, validated learning outcomes, or user adoption.

**Stack:** Next.js, Express, tRPC, Better Auth, Prisma, PostgreSQL/Supabase, OpenAlex, TypeScript, Bun, Turborepo; separate web and API deployments on Vercel. Architecture: browser → Next.js same-origin proxy → Express/tRPC → Prisma → PostgreSQL; admin-triggered OpenAlex ingestion feeds metadata processing.

**Documented release evidence:** 59 unit/component tests, 39 integration tests, 8 Playwright E2E tests, and passing production builds, as recorded in V1 acceptance. Results predate final login/registration visual refinement. Do not add the overlapping 25 web component tests to the 59 or represent these as current rerun results. No active-user count supplied.

**Public links:** [Live website](https://deepread-academic.vercel.app/), [Source](https://github.com/solc1us/deepread), [Release record](https://github.com/solc1us/deepread/blob/main/docs/release.md), [Final acceptance](https://github.com/solc1us/deepread/blob/main/docs/final-acceptance.md). Recheck links before release. Current uptime not independently confirmed.

**Assets:** actual library, difficulty filters, reading view, and admin pipeline screenshots; simplified architecture/data-flow diagram. Sanitize records and credentials. No fake classifier scores or accuracy metrics.

### 04 — Solyn (`solyn`)

- Subtitle: AI-powered personal work management assistant
- Role: Product Creator & Software Engineer
- Context: independent personal product
- Status: In development (not released)
- Summary: Exploring conversational assistance for people managing competing responsibilities and multiple projects.

**Case-study introduction:** Solyn started with the problem of feeling overwhelmed by scattered tasks, project context, and competing deadlines. The product explores a conversational interface that helps people organize their responsibilities and retrieve relevant context without navigating through multiple screens.

**Product direction:** a focused assistant for managing the user's own workload, not a claim to be a more capable general-purpose agent than Hermes or other assistants. The design opportunity is structured personal work context, continuity, and deliberate prioritization. Chat is an interaction mechanism, not a differentiator by itself.

**Planned capabilities (label explicitly as vision/roadmap):** conversational capture, context-aware assistance, cross-project awareness, contextual planning, daily briefings, suggested prioritization, context recovery, workload awareness and reminders. Prioritize validated workflow needs over feature breadth. Never present these as completed features without implementation evidence. Confirmation of actual working flows, stack, repo and demos remains pending; no release, usage, or outcome claim.

**Public vision copy:** The long-term goal is to help users regain clarity through structured project context, conversational planning, workload awareness, and continuity across multiple responsibilities.

**Assets:** approved development screenshots or recordings with caption “Development preview”; conceptual flow diagrams labeled “Planned workflow” where appropriate. Show actual implemented work separately from product vision. No fabricated chat results as real product evidence.

### 05 — Fall Detection (`fall-detection`)

- Subtitle: Assistive technology research for elderly care
- Role: Business Analyst & Engineering Contributor
- Context: competition and personal applied-research interest; collaborative engineering.
- Status: Research stage
- Summary: Exploring fall detection through problem discovery, user needs and product validation.

**Case-study introduction:** This research project explores how fall detection technology could support elderly care. My role focuses on understanding user needs, validating the problem, and translating research findings into a product direction, while participating in engineering exploration with the team.

**Evidence focus:** research findings, problem framing, stakeholder needs, requirements and the rationale for an appropriate product direction. Do not claim clinical efficacy, detection accuracy, a working prototype, completed field validation, or a technology selection until verified. Use a research view instead of a fabricated product screenshot or live monitoring interface.

**Assets needed:** approved research material, anonymized evidence, study/competition name, confirmed scope and milestones, and any actual prototype evidence if later available. Final project name is pending; use Fall Detection as the working display name.

## 3. How I Work — Built in Layers

General practice copy only; project evidence remains in My Projects and the case studies.

| Layer | Public copy |
|---|---|
| Understand | Find out who needs the software, what gets in their way, and what a useful outcome would look like. |
| Design | Map the workflow, decide what belongs in the first release, and give the system room to change. |
| Engineer | Connect the interface, application logic, and data so each part supports the way people use the product. |
| Deliver | Review and deploy changes, then use what happens in practice to decide what to improve next. |

Technology tags can supplement project pages, but no proficiency percentages, artificial years of experience or unverified certifications. Avoid a giant decorative logo wall.

## 4. Experience and education

Present recent technical experience first. Education overlaps roles; don't imply these roles were sequential or full-time employment. RESORA appears in both My Projects and Experience with a link, not repeated long copy.

| Period | Role / organization | Draft summary |
|---|---|---|
| Sep 2026 – Present | Project Manager — RESORA | Lead a 12-member team, requirements engineering, technical review, and iterative delivery; contribute to engineering and infrastructure as needed. |
| Feb – Jun 2026 | Object-Oriented Programming Lab Assistant — Informatics Lab, Telkom University | Guided 30+ students during weekly programming laboratory sessions, helping them understand object-oriented concepts and resolve implementation problems. |
| Sep 2025 – Jul 2026 | Media Division Lead — Senior Residents 13 | Led a nine-member team managing social media and internal documentation; produced communication and visual content for 5+ major dormitory events, and supported resident coordination. |
| 2024 – Present | Bachelor's degree program in Software Engineering — Telkom University | 2024 cohort; focus on software engineering. No graduation date supplied. |
| Jan 2023 – Aug 2024 | Music Division Lead — Fire Community | Developed work programs and beginner training resources; collaborated across divisions on events attended by 100+ participants. |
| Sep 2019 – Aug 2024 | Community Cell Lead — Fire Community | Led regular activities for a seven-member group and facilitated group and individual mentoring. |

The last two roles are relevant for leadership and mentoring; keep their presentation concise. Metrics in this table come from the owner-provided experience screenshot and conversation; they are not independently audited.

## 5. Contact and personal imagery

- GitHub: https://github.com/solc1us (confirmed handle from project references).
- Professional email: pending owner input.
- LinkedIn: pending owner input.
- Resume PDF: optional, pending approved file.
- Professional portrait: optional; no photo approved. Do not invent or use a stock portrait as the owner.
- Domain: pending.

The Contact section links to the confirmed GitHub profile only. Omit unsupplied links and imagery rather than showing placeholders. At least one approved, usable professional contact path is required before launch; confirm that path during publication review.

## 6. Publication checklist

P5.1 case studies remain text-first with a RESORA delivery sequence and the existing DeepRead system diagram. Alumni describes system capabilities as team work and does not assign unconfirmed modules. Solyn remains unreleased and describes product vision separately. Fall Detection presents research scope, not validation results. The unconfirmed inputs below are intentionally omitted from the rendered pages.

- [ ] Confirm RESORA organization display name, stack, publishable screenshots and deployment description.
- [ ] Confirm Alumni Attendance personal modules, dates, event context, and permission for screenshots/photos.
- [ ] Capture actual DeepRead screenshots; verify public links and release status.
- [ ] Audit actual Solyn implementation and distinguish it from roadmap; obtain approved evidence.
- [ ] Confirm Fall Detection name, research scope and approved evidence.
- [ ] Confirm a usable professional contact path, optional LinkedIn, résumé, and portrait.
- [ ] Confirm production domain and approved social preview image for release metadata.
- [ ] Review usage permissions and redact credentials, identifiers and sensitive data before adding any assets.
- [ ] Owner reviews final English copy and status labels.
