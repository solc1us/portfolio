# Portfolio Content Specification

Version 0.4 · P5.2 · English public copy, owner-confirmed facts, and repository evidence

Use this as the factual source of truth. Keep team capabilities separate from individual contributions, distinguish source inspection from live validation, and label research concepts and product vision. Do not publish internal TODOs, unapproved assets, or inaccessible links.

## 1. Identity and About Me

- Name: Jeremy Marcelino
- Public title: Software Engineer
- Education: S1 Rekayasa Perangkat Lunak, Telkom University (public English description: bachelor’s degree program in Software Engineering)
- Cohort: 2024; no graduation date supplied
- Positioning: product-minded software engineer with full-stack development and product engineering experience
- Hero supporting line: Building software with a product mindset.

**Approved About Me copy:**

> I'm a Software Engineering student at Telkom University with a focus on full-stack development and product engineering.
>
> My experience spans independent products, collaborative software development, and technical project management. I'm particularly interested in turning real-world problems into well-designed, maintainable software.

Place the approved copy after the hero and before My Projects, without a visible section title. Keep About Me as a semantic heading. Use the 3:4 portrait slot at `src/assets/portrait/jeremy-marcelino.jpg`. Until supplied, use an abstract, non-photographic placeholder. Preserve the actual portrait’s white background initially.

## 2. My Projects

Order: RESORA → Alumni Event & Attendance System → DeepRead → Solyn → JULPA. Each has its own case study. Use project-specific narratives, not a fixed set of headings or fabricated media. Do not add decorative trailing periods to names.

### 01 — RESORA (`resora`)

- Role: Project Manager & Engineering Contributor
- Status: Operational · Active Development
- Period: September 2026 – Present
- Context: dormitory operations; 12-person development team including Jeremy
- Public source: https://github.com/Tel-U-Dormitory/resora

RESORA supports dormitory operations, event coordination, attendance, and internal communication. Jeremy leads requirements engineering and initial definition, reviews team deliverables and implementations, coordinates iterative delivery using Agile practices, and guides technical decisions and team engineering practices. He contributes to engineering when needed, implemented the initial QR attendance workflow before handing ongoing development to the team, and established and maintained infrastructure across a VPS and Vercel with separate development and production environments. This describes his delivery responsibilities, not a claim of sole authoring or a current deployment topology.

The public repository’s [README](https://github.com/Tel-U-Dormitory/resora/blob/main/README.md), [architecture](https://github.com/Tel-U-Dormitory/resora/blob/main/docs/architecture.md), app manifests, and API tree corroborate Next.js, TypeScript, Express, tRPC, Drizzle, PostgreSQL, Better Auth, and the identity, events, committee, attendance, and broadcast modules. Do not infer adoption, uptime, or a delivery framework beyond Agile practices.

Shared diagram: Map → Plan → Delegate → Monitor → Review → Iterate → Map. The circular arrangement makes the return to mapping explicit. Label it as Jeremy’s simplified delivery approach, not the platform’s software topology or a mandated team process.

Media pending: approved dormitory workflow and QR attendance captures; redact resident information, credentials, and QR tokens.

### 02 — Alumni Event & Attendance System (`alumni-attendance`)

- Short index label: Alumni Attendance
- Role: Full-Stack Developer, on a collaborative team
- Status: Used at real-world events
- Context: university community-service collaboration for Pondok Pesantren Al-Falah, Nagreg

Jeremy designed REST APIs and relational models for alumni, events, QR credentials, attendance, and reports. He built QR generation and scanning with active-period, expiration, event, and duplicate-attendance checks; secured administrator and alumni workflows with Laravel Sanctum and role-based authorization; and automated attendance recaps and report filters so administrators could access records without reconciling them by hand. These are owner-confirmed CV contributions; the larger platform was built collaboratively. Do not attach an invented number to the reporting improvement.

Shared diagram: generate the event QR → scan on mobile → validate the credential and event → check active period and expiration → check for duplicate attendance → record or reject. This is a simplified account based on owner-confirmed contributions and prior documentation, not a current repository audit.

Next.js, Laravel, Laravel Sanctum, and relational modeling are supported by the owner’s CV and prior repository documentation. Both supplied repositories returned 404 to unauthenticated requests in P5.2. Keep the links out of the portfolio until accessible URLs are confirmed; do not infer framework versions or current dependencies from the old documentation.

- Frontend reference: https://github.com/ppalafalah/fe-presensi-event-alumni
- Backend reference: https://github.com/ppalafalah/presensi-event-backend
- HKI registration: owner-confirmed; certificate or verified Google Drive link pending. Do not render a certificate action yet.
- Media pending: approved scanner and admin reporting captures. Redact names, records, account details, and QR tokens; obtain permission for photographs.

### 03 — DeepRead (`deepread`)

- Role: Independent Software Engineer
- Status: V1 deployed
- Documented V1 release: 24 July 2026
- Public sources: [live application](https://deepread-academic.vercel.app/), [repository](https://github.com/solc1us/deepread), [release record](https://github.com/solc1us/deepread/blob/main/docs/release.md), [V1 acceptance](https://github.com/solc1us/deepread/blob/main/docs/final-acceptance.md)

Jeremy independently designed, built, and deployed DeepRead to help students discover approachable open-access papers and track their reading. V1 supports discovery and filtering, reading progress, bookmarks, and private notes. Its OpenAlex pipeline validates metadata and open-access information, handles duplicates, persists papers and logs ingestion. A rule-based difficulty estimate and admin review route incomplete or low-confidence records for review. The estimate uses metadata rather than full-text analysis or an LLM; it does not measure comprehension.

**Engineering result: 68% less ingestion time** in the owner-confirmed benchmark. The owner has an existing benchmark log. The public [ingestion service](https://github.com/solc1us/deepread/blob/main/packages/api/src/services/openalex-ingestion.ts) and limits source independently verify that the write stage processes up to eight independent paper saves concurrently. The bound keeps the workload controlled; do not imply that every pipeline stage runs concurrently. Do not invent hardware, dataset size, baseline methodology, or present this as a rerun or a guarantee.

Repository docs verify TypeScript, Next.js, Express/tRPC, Better Auth, Prisma, PostgreSQL, and OpenAlex. Browser requests go through a same-origin Next.js proxy to the Express/tRPC API and through Prisma to PostgreSQL. The shared diagram focuses on ingestion and classification rather than browser topology: OpenAlex → validation → deduplication → saves marked pending, then a separate admin-triggered rule-based classification step with published, needs-review, or rejected outcomes. The V1 acceptance record is historical release evidence, not current tests or adoption. The live URL returned HTTP 200 during P5.2, not a functional availability audit.

Media pending: library, reading view, and sanitized admin ingestion capture. Do not show private reading notes or credentials.

### 04 — Solyn (`solyn`)

- Role: Product Creator & Software Engineer
- Status: In development · Not released
- Public source: https://github.com/solc1us/solyn

Solyn is a personal AI workspace for people juggling projects and responsibilities. Its conversational interface sits alongside structured project notes so users can work with their project knowledge without navigating several screens. Main-branch workspace routes, [chat documentation and source](https://github.com/solc1us/solyn/tree/main/apps/web/src/features/chat) corroborate project and note management, persistent conversations, contextual note retrieval, project-scoped assistance, editable note drafts, explicit save confirmation, and chat history management (rename/delete for Main Chat). This is implementation evidence, not a production readiness or live-service claim.

Lead with user control: Solyn prepares an editable note draft; the user reviews and confirms it before it becomes a saved note. Keep daily briefings, reminders, and automated prioritization explicitly under product vision. Show approved development captures only, separately from plans.

### 05 — JULPA (`julpa`)

- Full name: Jaga Usia Lanjut melalui Pemantauan dan Asistensi
- Role: Business Analyst & Engineering Contributor
- Status: Research & Design · In Development
- Context: collaborative applied AI research

JULPA is a proposed AI-assisted monitoring solution for older adults, focused on fall detection and incident management. Jeremy contributes business analysis, user-needs research, problem validation, requirements definition, product and system design, and engineering exploration. Do not imply clinical efficacy, measured detection accuracy, field validation, or an implemented prototype.

The owner-supplied concept describes a software-centered design. **Initial proposal:** webcam input → JULPA Core (AI & incident management) → web alert. **Planned integrations:** CCTV and IP cameras as additional inputs; WhatsApp Call as a communication channel. Draw an original concept diagram from these supplied relationships, with solid links for the initial proposal and dashed links for planned integrations, identified by a text legend. No component is shown as operational. Approved research and design media are pending.

## 3. How I Work — Built in Layers

General practice copy only; project evidence remains in My Projects and the case studies.

| Layer | Public copy |
|---|---|
| Understand | Find out who needs the software, what gets in their way, and what a useful outcome would look like. |
| Design | Map the workflow, decide what belongs in the first release, and give the system room to change. |
| Engineer | Connect the interface, application logic, and data so each part supports the way people use the product. |
| Deliver | Review and deploy changes, then use what happens in practice to decide what to improve next. |

## 4. Experience and education

Keep the overlapping ranges and six roles. Do not imply completed education or full-time employment. RESORA links to its case study.

| Period | Role / organization | Scope |
|---|---|---|
| Sep 2026 – Present | Project Manager — RESORA | Requirements, technical review, software delivery and infrastructure alongside a 12-member team. |
| Feb – Jun 2026 | Object-Oriented Programming Lab Assistant — Informatics Lab, Telkom University | Guided 30+ students in weekly programming labs. |
| Sep 2025 – Jul 2026 | Media Division Lead — Senior Residents 13 | Led a nine-member team managing media and documentation and supporting major dormitory events. |
| 2024 – Present | Bachelor’s degree program in Software Engineering — Telkom University | 2024 cohort. |
| Jan 2023 – Aug 2024 | Music Division Lead — Fire Community | Developed programs and beginner training resources; helped deliver events across divisions. |
| Sep 2019 – Aug 2024 | Community Cell Lead — Fire Community | Led regular activities and facilitated group and individual mentoring for seven members. |

## 5. Contact

- Primary email: `jeremimarcelino.jm@gmail.com` (native `mailto:`)
- GitHub: https://github.com/solc1us
- Discord username: `solc1us` (display and copy; no profile URL)
- LinkedIn and résumé: optional; no approved destination or file supplied

## 6. Publication checklist

- [ ] Supply the approved white-background portrait and project media using the paths in [README](../README.md#asset-handoff).
- [ ] Supply the verified Alumni HKI certificate or Drive link, plus publicly accessible source URLs if available.
- [ ] Review screenshot permissions and redact sensitive data before adding files. Confirm descriptive alt text against the supplied captures.
- [ ] Confirm publication domain, hosting, and social preview image. Recheck external links and public statuses before release.
- [x] Owner approves the P5.2 copy and rendered experience.
- [ ] Separately authorize the media-free soft launch; pending portrait, screenshots, HKI, and final metadata are not blockers. Do not enable `PORTFOLIO_APPROVED_MEDIA` or stage pending media before approval.
