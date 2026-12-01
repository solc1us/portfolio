# Interaction and Motion Specification

Version 0.2 · Core interactions through P4

## 1. Motion tokens and general rules

| Token | Default | Range / purpose |
|---|---:|---|
| Instant | 0 ms | Reduced-motion state change |
| Micro | 160 ms | 120–180 ms, focus/hover/icon feedback |
| Standard | 350 ms | 250–400 ms, tabs/selection |
| Layout | 500 ms | 400–600 ms, preview/layout transformation |
| Cinematic | 800 ms | 600–1000 ms, hero formation/major transition |
| Ambient | None by default | Only approved quiet visual motion; pause when offscreen |

Starting ease: CSS `cubic-bezier(.22,1,.36,1)` or GSAP `power3.out` for responsive entry; `power2.inOut` for controlled bidirectional transitions. They need not be numerically identical. Avoid bouncy easing unless specifically justified. Prefer transform and opacity; SVG drawing or other expensive properties only within bounded elements. Fast repeated inputs must interrupt or replace old timelines, not queue them. Never delay navigation or essential content solely for animation. Respect `prefers-reduced-motion` at initialization and if preference changes; keep interaction semantics and selection feedback. Auto-running nonessential motion lasting beyond five seconds needs a pause/stop mechanism or must stop automatically. Avoid flashing.

## 2. Core behavior contracts

IX-01–06 are implemented in the approved P3 entrance and archive. Archive selection is explicit (no hover preview); the default is RESORA and DeepRead provides the two-view switch.

### IX-01 — Architectural hero formation (Core / P3)

Trigger: first meaningful render. Form the original layered line structure through an approximately 800 ms GSAP timeline or SVG stroke drawing; short stagger for layers. Name, title, links and a meaningful static representation exist before JS. Do not play on every minor state change or lock scrolling. If images/fonts/scripts are slow, present a static hero without overlay. Reduced motion: static complete geometry. Acceptance: initial content readable, no layout jump, no blocking, clean navigation away/back. Reference: Bencho Blueprint Loader / Line Sphere, Dennis Snellenberg. Use SVG/CSS/GSAP initially.

### IX-02 — Pointer-responsive structure (Core / P3)

Trigger: pointer move inside visual region on fine-pointer desktop. Small tilt/depth or layer displacement (start around ±6–10 degrees or a similarly restrained translation); return to rest on pointer leave/blur. No reflow; coalesce updates or use GSAP quick setters; no layout reads in a hot loop. Touch, reduced motion, offscreen and background tab: static or simplified. Decorative geometry is aria-hidden and non-interactive; no keyboard task depends on it. Acceptance: stable text, no excessive jitter, no runaway listeners/loops. Actual structure is prototype-gated, not a requirement to use 3D.

### IX-03 — Interactive project index (Core / P3)

State: `selectedSlug`, initial `resora`; `activeView` defaults to the first supported view when one exists; otherwise there is no active view. Optional ephemeral hover preview state must be separate from committed selection. Explicit activation by pointer, touch, Enter/Space sets selected project; each project also has a real case-study anchor (do not nest links/buttons). Prefer list of buttons with clear selected state or properly implemented tabs; if tabs use correct tab/panel association, roving focus and arrow keys. Keyboard focus alone does not unexpectedly change pages. Hover preview, if used, is optional and fine-pointer only; on leave restore committed selection. Do not hide critical information behind hover.

No JS: server-rendered project names, summaries and direct case-study anchors. On JS initialization enhance same content or replace with an equivalent island without double navigation. On back/forward native history works; preserving archive selection via session/history is an enhancement, not a required deep-link state. All five entries must be directly accessible. Mobile selection should make new preview apparent without trapping scroll or moving focus unexpectedly. Acceptance: all selections correct, no blank panel, fast repeated switching settles to latest item; focus remains visible.

### IX-04 — Project preview transformation (Core / P3)

On committed selection, update project information atomically. Use short outgoing/entering clip/opacity/transform or GSAP Flip where genuinely helpful, with no long blank state. Cancel or reconcile any active timeline before new selection. Asset loading may show a bounded neutral placeholder with alt text, not a fake screenshot. Preserve media aspect ratio to avoid CLS. Accent transition applies only to preview scope. Reduced motion: instant update. Acceptance: rapid sequence A → B → C always ends on C, correct metadata and link, no stale image/overlay, no focus stealing.

### IX-05 — Contextual evidence switch (Core / P3)

Labels and availability are data-driven. Proposed: RESORA Product / Workflow; Alumni and DeepRead Product / Engineering; Fall Detection Research / Approach. With zero evidence views, render the complete summary; with one, render evidence inline; only provide a switch with two or more supported views. Keep product vision separate and explicitly labeled, including for Solyn. Changing project resets to its first valid view or to no view; never carry an unsupported view across projects. Controls are labeled, keyboard-operable, and have visible selected state. Keep status and contribution clear across views; future features always explicitly labeled. Transition standard/layout timing; reduced motion instant. Acceptance: correct content on every valid state; no empty, invented, or misleading view; accessible reading equivalent.

### IX-06 — Inside view / system visualization (Core candidate / P3)

For prototype use DeepRead as the first technical evidence example: browser → Next.js proxy → Express/tRPC → Prisma → PostgreSQL; OpenAlex admin ingestion and classifier are separate contextual flow. Represent relationships accurately in simplified 2D SVG; layered/exploded visual is an editorial metaphor and must not imply an incorrect network topology. Provide visible labels and text alternative. RESORA use delivery/requirements workflow if verified; Alumni use validated portal/API flow; Solyn mark planned architecture as vision; Fall Detection research flow only. When view changes, use a constructive layer transition; no endlessly moving lines, fake metrics or unreadable nodes. If prototype is visually noisy, use simpler diagram and keep the meaningful switch. Acceptance: reader can explain the relationship; text equivalent matches; mobile diagram is readable or falls back to stacked descriptions. Reference: affectUI Agent Graph, Bencho Spec Inspector, Arc UI layout morphing.

### IX-07 — Connected engineering process (Core / P4)

Implemented: four stages from CONTENT default to Understand. Native buttons update one evidence panel below the stable vertical index; focus remains on the activation control. The selected stage is indicated with `aria-pressed`, a highlight, and a short CSS rule transition. Without JS, all four descriptions and project links render inline. Reduced motion changes selection immediately. The stages describe recurring activities, not a universal sequence. Acceptance: all stages and project links work on desktop and mobile with equivalent reduced-motion content.

### IX-08 — Professional journey (Core / P4)

Implemented: a static date-and-role register keeps all six ranges and summaries visible, including overlapping roles and education. The RESORA entry links to its case study. Mobile stacks each date above its role; there is no timeline animation or disclosure. Acceptance: actual dates and summaries are correct and accessible without JS.

## 3. Enhancements and experiments (not launch blockers)

| ID | Interaction | Conditions and fallback |
|---|---|---|
| IX-09 | Case-study page transitions | P5 only if supported by installed Astro version; use native navigation otherwise. Preserve history, anchors, focus and lifecycle cleanup. No artificial loading. |
| IX-10 | Screenshot stack/gallery | Actual approved images only, keyboard/touch next/previous, meaningful alt; static gallery fallback. No drag-only interaction. |
| IX-11 | Ruler-style reading navigation | Long case studies only, genuine anchor links, visible focus and labels; ordinary TOC fallback. |
| IX-12 | Morphing icons | Functional state feedback (menu/copy) only; accessible text label and static icon fallback. |
| IX-13 | Halftone imagery | Experiment after real image assets; do not distort evidence or invent a portrait. |
| IX-14 | Command palette | Deferred; only if navigation complexity justifies it. Native links remain. |
| IX-15 | WebGL visual | Deferred; only if SVG/Canvas cannot achieve approved direction and performance is measured. |

## 4. Implementation guardrails

Astro for markup/routes, Svelte for reactive state, CSS for basic feedback, GSAP for orchestrated animation. Use `gsap.context()`/revert or equivalent component-scoped cleanup; remove listeners, RAF loops, observers, and ScrollTriggers on unmount/navigation. Register only needed plugins and avoid duplicate initialization. If Lenis is enabled, integrate a single scroll/animation ticker, respect anchors, native input and reduced motion, clean up on navigation; otherwise leave it unused. No React, Motion, paid component imports or WebGL by default.

## 5. Lean verification matrix

| Scenario | Expected result |
|---|---|
| First render / slow JS | Name, title, nav and core work links immediately usable |
| Desktop pointer + keyboard | Hero responds without interfering; index and all controls usable |
| Mobile touch | No hover/drag dependency, no unintended overflow |
| Rapid project/view switching | Last intended state wins; correct metadata/media; no timeline accumulation |
| Reduced motion | Complete content, instant/quiet states, no compulsory motion |
| Direct case-study URL / back / refresh | Correct route, content, navigation and focus behavior |
| Failed optional media/scripts | Static summary/evidence fallback; no hidden entire page |
| Long titles and missing assets | Readable layout and honest placeholders only in development |

P3 tests IX-01 through IX-06 as a cohesive experience before P4. Prioritize visual review over implementing all optional effects. Document actual checks and failures; don't claim live interaction quality from source review alone.
