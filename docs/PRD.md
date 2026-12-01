# Personal Portfolio — Product Requirements Document

| Field | Value |
|---|---|
| Version | 0.2 |
| Status | Consolidated baseline; visual execution subject to prototype review |
| Owner | Jeremy Marcelino |
| Product | Personal portfolio website |
| Internal creative concept | Living Studio — Software as Architecture |
| Language | English |
| Architecture | Static, frontend-only |
| Date | 2026-12-01 |

## 1. Product overview

A professional, interactive portfolio for Jeremy Marcelino, a Software Engineering student at Telkom University (2024 cohort) whose work spans full-stack development, requirements engineering, product delivery, and technical leadership. The public professional title is **Software Engineer**; a product-minded approach is the positioning, not a separate job title.

The website is intended to replace the need to send a portfolio PDF. It should be memorable enough to encourage exploration while remaining useful to a visitor who wants to evaluate experience, individual contributions, engineering decisions, and evidence quickly. A downloadable resume is a separate, optional asset.

### Objectives

- Support career opportunities, personal branding, and sharing selected projects through direct URLs.
- Communicate the owner's ability to understand problems, design systems, implement software, and participate in delivery and iteration.
- Show actual product and engineering work, including collaborative and independent projects, rather than relying on generic claims or skill ratings.
- Demonstrate frontend craftsmanship through a coherent interactive experience, not unrelated animations.

### Audience and success

Primary: recruiters, hiring managers, engineering teams, and potential collaborators. Secondary: academic and professional contacts and other developers.

A visitor should be able to identify the owner, professional role, work, and contact paths without waiting for animations or navigating through a mandatory experience. A deeper visitor should be able to explore project evidence and understand the owner's role, context, decisions, status, and limitations. Each published case study must be directly shareable. No numerical conversion or traffic target is assumed; feedback from representative visitors and owner review is sufficient for the initial release.

## 2. Product principles

1. Content first, experience enhanced: animation reinforces hierarchy, relationships, exploration, or feedback.
2. Distinctive but usable: a coherent visual metaphor with familiar public navigation; no mandatory puzzles, loaders, drag gestures, or scroll sequences.
3. Evidence before claims: distinguish personal contribution from team capabilities, deployment from adoption, and roadmap from implemented functionality.
4. Progressive enhancement: readable static content, native navigation, keyboard access, and reduced-motion alternatives.
5. Purposeful scope: no backend, unnecessary dependencies, or elaborate QA infrastructure for its own sake.

## 3. Scope and information architecture

### In scope

- English identity, introduction, and technical interests.
- Custom editorial visual identity and architectural signature hero.
- One Selected Work collection with five projects, without public flagship/featured/research tiers.
- Interactive work index and project-specific previews, with deeper technical/research evidence when useful.
- Dedicated, shareable project detail pages.
- Engineering approach (Understand → Design → Engineer → Deliver & Evolve) tied to real work.
- Education, relevant professional and leadership experience, contact, and verified external links.
- Responsive layouts, accessibility, metadata, social previews, static build and deployment.

### Out of scope

Authentication, database, CMS, server-side contact processing, blog, multilingual UI, analytics/tracking by default, gamification, simulated desktop OS, and any implementation of the portfolio's showcased products themselves. A project archive route, WebGL, command palette, and elaborate media interactions are optional only after core experience review.

### Proposed routes (baseline)

| Route | Purpose |
|---|---|
| `/` | Main portfolio experience; direct section links `#work`, `#practice`, `#experience`, `#contact` |
| `/work/resora/` | RESORA case study |
| `/work/alumni-attendance/` | Alumni Event & Attendance System case study |
| `/work/deepread/` | DeepRead case study |
| `/work/solyn/` | Solyn development and product vision |
| `/work/fall-detection/` | Research / competition case study |
| `/resume.pdf` | Optional, only once an approved PDF is supplied |

Navigation is hybrid: continuous main experience plus independent project pages. This is the working design decision, not a requirement for a separate mode or duplicate website. No `/work/` archive is required at launch. The public navigation uses clear labels rather than internal concept names.

## 4. Content inventory and priority

Default order: RESORA, Alumni Attendance, DeepRead, Solyn, Fall Detection. All appear within the same work collection. RESORA leads by default because it demonstrates live product delivery and leadership; Alumni Attendance demonstrates software used at real events; DeepRead demonstrates independent end-to-end development. Solyn and Fall Detection show ongoing exploration and research. Ordering and editorial depth convey importance, not badges or arbitrary size differences.

See `CONTENT.md` for copy, facts, evidence, and outstanding inputs. No unsupported metrics, invented screenshots, or misleading claims. Project status must be visible near each project summary. Any planned capability must be labeled accordingly.

## 5. Functional requirements

| ID | Requirement | Priority | Acceptance |
|---|---|---|---|
| FR-01 | Present name, Software Engineer title, and product-minded positioning. | Must | Visible on initial render, including with motion disabled. |
| FR-02 | Provide direct navigation to work, experience, and contact. | Must | Native links, usable keyboard focus, back/forward behavior, no animation gate. |
| FR-03 | Provide a coherent interactive hero. | Must | Approved visual forms/responds without covering content; static mobile/reduced-motion fallback. |
| FR-04 | Present all five projects through a selectable work index. | Must | Each is reachable by keyboard, touch and pointer; correct preview, status, role, and case-study link. |
| FR-05 | Offer relevant project-specific evidence views. | Must | Technical, workflow, or research views only where supported; no forced identical system diagrams. |
| FR-06 | Provide independent case-study routes. | Must | Direct access and refresh work; readable overview, role, status, relevant evidence and limitations. |
| FR-07 | Explain engineering approach using project evidence. | Must | Each stage links or refers to appropriate actual work; no arbitrary skill percentages. |
| FR-08 | Present relevant education and experience. | Must | Dates and roles remain readable without interactive exploration. |
| FR-09 | Provide professional contact and profile links. | Must | Only approved, valid destinations shown; no fake email, resume, or LinkedIn URL. |
| FR-10 | Provide consistent state feedback and purposeful motion. | Must | Clear selection/focus; reduced motion does not remove content or functionality. |
| FR-11 | Provide transitions between major views. | Should | No broken history, stale state, focus loss, or animation-dependent navigation. |
| FR-12 | Provide resume access if available. | Should | Actual approved PDF/link opens; omit if missing. |
| FR-13 | Provide rich media/diagram enhancements when justified. | Could | Evidence accurate and accessible; standard alternative available. |
| FR-14 | Offer extra archive or experimental navigation. | Could | Only after approval and a demonstrated need. |

## 6. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | Mobile-first adaptation from approximately 360 px, with no unintended horizontal overflow; tablet and desktop layouts remain coherent. |
| NFR-02 | Aim for WCAG 2.2 AA fundamentals: semantic HTML, contrast, keyboard access, visible focus, meaningful names and alt text. No compliance claim without audit. |
| NFR-03 | Respect `prefers-reduced-motion`; motion never gates content. Avoid uncontrolled persistent motion. |
| NFR-04 | Optimize imagery, fonts, hydration and animation; no heavy effect without a measured reason. |
| NFR-05 | Essential content and navigation remain usable if optional scripts/animation fail. |
| NFR-06 | Use predictable routes, meaningful titles, metadata, and a sitemap once domain is configured. |
| NFR-07 | Centralize typed content and design/motion tokens; avoid framework duplication. |
| NFR-08 | No confidential organizational data, credentials, personal user information, or unapproved assets in public output or repo. |
| NFR-09 | Validate on representative Chromium desktop/mobile viewports; check other available browsers where practical. |

Performance goals (not claims): LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms at the 75th percentile where field data becomes available. During development use lab LCP/CLS and interaction responsiveness as proxies; do not describe lab results as measured field INP.

## 7. Technical direction

Astro static output, TypeScript strict, Svelte 5 islands where state is necessary, Tailwind CSS 4 plus custom CSS, GSAP and its bundled plugins where useful, optional Lenis already installed, local content, Git/GitHub, proposed Vercel static hosting. No React integration or WebGL dependency by default. See `TECHNICAL.md` for implementation decisions and repository reconciliation.

## 8. Release acceptance

The initial release is acceptable when the professional identity and all five project narratives are accurate; the approved hero/work archive are distinctive and functional; essential information can be reached directly; case studies work by URL; actual assets are approved; keyboard, mobile, and reduced-motion behavior work; no broken links or runtime errors are observed in representative flows; static build succeeds; and the owner approves visual quality and publication. Missing optional links or images may be omitted, but missing material claims or confidential assets cannot be published as placeholders.

## 9. Roadmap and decision ownership

Use `ROADMAP.md` as the only detailed phase plan. P0 scaffold exists in the repository; P1 discovery and creative direction are consolidated in this baseline; P2 prepares implementation; P3 validates the signature experience before broad build-out. Visual quality is gated by owner review, not merely a passing build.

`DESIGN.md` defines visual direction; `INTERACTIONS.md` defines behavior; `CONTENT.md` owns factual content; `TECHNICAL.md` owns architecture; `AGENTS.md` governs agent work. Remaining decisions include final typeface/palette execution, signature geometry, optional photo, contact/resume details, final domain, assets, and individual contribution details noted in `CONTENT.md`. Resolve via prototype or owner confirmation; do not silently invent them.
