# Interaction and Motion Specification

Version 0.4 · Core interactions through P5.2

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

IX-01–02 retain the approved P3 hero behavior. P5.1 refines the project index and preview without changing the default project or evidence rules, and replaces P4's practice and experience layouts.

### IX-01 — Architectural hero formation (Core / P3)

Trigger: first meaningful render. Form the original layered line structure through an approximately 800 ms GSAP timeline or SVG stroke drawing; short stagger for layers. Name, title, links and a meaningful static representation exist before JS. Do not play on every minor state change or lock scrolling. If images/fonts/scripts are slow, present a static hero without overlay. Reduced motion: static complete geometry. Acceptance: initial content readable, no layout jump, no blocking, clean navigation away/back. Reference: Bencho Blueprint Loader / Line Sphere, Dennis Snellenberg. Use SVG/CSS/GSAP initially.

### IX-02 — Pointer-responsive structure (Core / P3)

Trigger: pointer move inside visual region on fine-pointer desktop. Small tilt/depth or layer displacement (start around ±6–10 degrees or a similarly restrained translation); return to rest on pointer leave/blur. No reflow; coalesce updates or use GSAP quick setters; no layout reads in a hot loop. Touch, reduced motion, offscreen and background tab: static or simplified. Decorative geometry is aria-hidden and non-interactive; no keyboard task depends on it. Acceptance: stable text, no excessive jitter, no runaway listeners/loops. Actual structure is prototype-gated, not a requirement to use 3D.

### IX-03 — Interactive project index (Core / P5.1)

Default to RESORA and its first supported view. On desktop, a button selects the project and a separate anchor opens its case study. On narrower screens, a labeled native select sits just above the preview and changes the same state. The preview includes a direct case-study link. Selection is explicit; hovering never commits a project.

No JS: server-rendered project names, summaries and direct case-study anchors. On JS initialization enhance same content or replace with an equivalent island without double navigation. On back/forward native history works; preserving archive selection via session/history is an enhancement, not a required deep-link state. All five entries must be directly accessible. Mobile selection should make new preview apparent without trapping scroll or moving focus unexpectedly. Acceptance: all selections correct, no blank panel, fast repeated switching settles to latest item; focus remains visible.

### IX-04 — Project preview transformation (Core / P3)

On committed selection, update project information atomically. Use short outgoing/entering clip/opacity/transform or GSAP Flip where genuinely helpful, with no long blank state. Cancel or reconcile any active timeline before new selection. P5.2 shortens preview movement and keeps text visible during transitions. Project media render only on case-study pages and only when a matching approved file exists. Accent transition applies only to preview scope. Reduced motion: instant update. Acceptance: rapid sequence A → B → C always ends on C, correct metadata and link, no stale image/overlay, no focus stealing.

### IX-05 — Contextual evidence switch (Core / P3)

Labels and availability are data-driven. DeepRead switches between Engineering and Product, starting with Engineering. RESORA, Alumni, Solyn, and JULPA each show one inline treatment; JULPA’s treatment is explicitly a proposal. With zero evidence views, render the complete summary; with one, render evidence inline; only provide a switch with two or more supported views. Keep product vision separate and explicitly labeled, including for Solyn. Changing project resets to its first valid view or to no view; never carry an unsupported view across projects. Controls are labeled, keyboard-operable, and have visible selected state. Keep status and contribution clear across views; future features always explicitly labeled. Transition standard/layout timing; reduced motion instant. Acceptance: correct content on every valid state; no empty, invented, or misleading view; accessible reading equivalent.

### IX-06 — Dimensional workflows (P5.2)

The archive and corresponding case studies share a dimensional-block renderer with ordered HTML steps and decorative SVG wires. Content and evidence rules are in `CONTENT.md`. RESORA runs clockwise from Map through Iterate and back to Map, with a dashed return and a sequential connector highlight. Keep node positions and text fixed. On narrow screens, retain the circle with a separate step key where legible or fall back to an ordered list with an explicit return. Alumni ends in record or reject; DeepRead separates admin classification from ingestion; Solyn requires confirmation; JULPA uses solid initial connections and dashed planned links. Nodes settle first, then the visible SVG wires draw once; choosing another engineering view can replay the diagram locally. Static and reduced-motion views expose the same steps, handoffs, and legends.

### IX-07 — Built in Layers (Core / P5.1)

The four architectural plates are native buttons with visible labels and `aria-pressed`. Default to Understand; activation retains focus and updates a polite live region with the selected description. CSS keeps the selected plate extended left and the copy visible. Four phase-offset GSAP loops animate joint pivots and props: survey (4.8 s), blueprint and model (5.8 s), workstation and connector (3.8 s), and assembly and inspection (5.85 s). The selected plate’s cycle plays 8% faster without restarting or changing the others. Scroll-driven assembly uses separate wrappers and never changes selection. Without JS, the drawing and all four descriptions are visible. No evidence links or sequence caveats.

### IX-08 — Experience chronology (Core / P5.1)

The duration bars share a date axis; overlap is visible and ongoing entries end in an arrow. Each track row is a native anchor to its focusable full entry, which receives a target highlight. All roles, dates, and summaries are readable before interaction, and the RESORA case-study link remains available. Hover and keyboard focus can highlight both a track row and its matching entry; the hash remains the native navigation state. Without JS, anchors and the target highlight still work.

### Contact — Copy Discord username (P5.2)

Email and GitHub remain native links. The Discord handle stays visible and selectable. Show Copy only when the Clipboard API is available; on activation announce success or manual-copy guidance in a polite status region without moving focus. No Discord link, modal, or custom clipboard fallback.

### Homepage scroll choreography (P5.2)

ScrollTrigger shifts only the hero’s outer SVG on exit, geometrically reveals the portrait, constructs archive evidence once, assembles and reveals the work scenes bottom up, draws the track’s duration bands, and reveals the Contact closing rule and secondary channels. Keep headings, links and descriptions readable; do not pin, snap, or couple scroll progress to selection. Reduced-motion changes revert active transforms. Static HTML provides complete content without these effects.

### Soft-launch motion controls and scrolling

When a continuous scene is visible, one Motion button pauses or resumes both the worker loops and the RESORA connector sequence. Pausing keeps the current phase and persists across selections and same-tab navigation. Scenes pause offscreen and while the document is hidden; reduced motion restores neutral artwork. No toggle is needed for the static or reduced-motion state.

Lenis 1.3.29 smooths mouse-wheel input on fine-pointer devices, with `lerp: 0.12`. Use the GSAP ticker as its only frame driver and forward scroll updates to ScrollTrigger. Touch, keyboard, nested scrolling, hash links, focus and browser history retain native behavior. Native scroll/navigation input cancels any remaining wheel inertia. Reduced motion disables the Lenis instance.

## 3. Enhancements and experiments (not launch blockers)

| ID | Interaction | Conditions and fallback |
|---|---|---|
| IX-09 | Case-study page transitions | P5.2 or later only if supported by installed Astro version; use native navigation otherwise. Preserve history, anchors, focus and lifecycle cleanup. No artificial loading. |
| IX-10 | Screenshot stack/gallery | Actual approved images only, keyboard/touch next/previous, meaningful alt; static gallery fallback. No drag-only interaction. |
| IX-11 | Ruler-style reading navigation | Long case studies only, genuine anchor links, visible focus and labels; ordinary TOC fallback. |
| IX-12 | Morphing icons | Functional state feedback (menu/copy) only; accessible text label and static icon fallback. |
| IX-13 | Halftone imagery | Experiment after real image assets; do not distort evidence or invent a portrait. |
| IX-14 | Command palette | Deferred; only if navigation complexity justifies it. Native links remain. |
| IX-15 | WebGL visual | Deferred; only if SVG/Canvas cannot achieve approved direction and performance is measured. |

## 4. Implementation guardrails

Astro for markup/routes, Svelte for reactive state, CSS for basic feedback, GSAP for orchestrated animation. Use `gsap.context()`/revert or equivalent component-scoped cleanup; remove listeners, RAF loops, observers, and ScrollTriggers on unmount/navigation. Register only needed plugins and avoid duplicate initialization. Keep one Lenis instance on eligible pages and clean up its wheel listeners and ticker on navigation or reduced-motion changes. No React, Motion, paid component imports or WebGL by default.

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
