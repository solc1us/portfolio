# Implementation Roadmap

Version 0.5 · Initial soft launch and final publication gates

## 1. Working method

Build in coherent, reviewable phases. The owner is final design/product authority; Codex implements scoped work and reports evidence. Avoid excessive paperwork, repeated full audits and speculative abstractions. A phase is not complete merely because a build passes. Each review should describe what changed, visual evidence when relevant, checks actually run, unresolved issues and suggested next action. Stop at explicit review gates; don't automatically continue, commit, push or deploy unless requested. Lightweight targeted verification during implementation; broader checks at phase boundaries.

## 2. Phase overview

| Phase | Goal | Status |
|---|---|---|
| P0 | Scaffold Astro/Svelte and dependencies/skills | Implemented |
| P1 | Discovery, positioning, creative direction | Consolidated baseline |
| P2 | Documentation and technical foundation | Implemented and approved |
| P3 | Signature interactive prototype | Implemented and approved; baseline for P4 |
| P4 | Core portfolio and all case studies | Implemented and approved as the functional baseline |
| P5.1 | Design & Experience Refinement | Implemented, verified, and owner-approved |
| P5.2 | Content & Final Polish | Implemented, verified, and owner-approved |
| P6.1 | Initial Vercel soft launch | Preparation and local verification complete; deployment not authorized |
| P6.2 | Final publication | Pending approved media, domain, and final metadata |

P0 and P1 are not invitations to restart discovery. Reopen decisions only if new evidence materially changes them.

## 3. P2 — Foundation

**P2.1 Repository reconciliation**: read all docs; inspect package/config/scripts/current starter and installed skills. Report any mismatch or missing dependency, verify dev/check/build baseline where feasible. Add minimal check/format configuration only if needed. Do not change framework or reinstall packages unnecessarily.

**P2.2 Design foundation**: implement global tokens, font candidates/fallbacks, base layout, responsive grid, semantic navigation, main content shell, reduced-motion rules. Use dark-first direction; no UI kit. Set up actual local fonts if permitted/available or explicitly use fallback until review. No final visual approval implied.

**P2.3 Content and routing**: implement typed project/experience/contact records based on CONTENT, stable slugs and static route skeletons, shared case-study layout, honest development placeholders and actual links only. Reserve space for imagery without fabricated product screens. Ensure static HTML and direct URLs work.

Exit: working dev/build/check where possible, one base layout and typed content architecture, five routes accessible, no unnecessary dependencies, concise report. P2 can be a single implementation pass with targeted checks, not three separate mandatory approval cycles.

## 4. P3 — Signature prototype (primary review gate)

**P3.1 Entrance**: design and implement an original architectural hero (IX-01/02), expressive type, visible identity, responsive SVG structure and controlled motion. Try one alternative if first direction is generic; do not create three production-ready variants.

**P3.2 Work Archive**: implement project index, selected preview and switching (IX-03/04), contextual evidence switch (IX-05), real links and status/role labels. Prototype DeepRead technical view (IX-06) using documented architecture, plus at least one distinct workflow/research/vision treatment if enough evidence exists. All five entries accessible, with honest fallback for missing imagery. Use actual approved images if supplied; do not wait for all assets to test behavior.

**P3.3 Visual review**: open browser with Playwright, inspect desktop/mobile screenshots and representative interactions; verify rapid switching, keyboard and reduced motion, no blocking. Provide representative case-study layout direction (DeepRead or RESORA with available content). Adjust visual hierarchy, type, spacing and motion from observed results rather than adding effects. Record exact browser checks, unresolved items, and any material design departures.

Exit/stop: owner reviews the actual experience, not just code. Required: strong hero, coherent Work Archive, meaningful technical evidence view, readable mobile fallback, direct work access, no known blocking runtime defect. If inside/outside metaphor adds friction, simplify the switch/diagram while retaining clear engineering evidence. Lock palette/type/geometry after review. Do not build remaining optional features before approval.

## 5. P4 — Core portfolio

**P4.1 Main experience**: complete Engineering Practice and Journey (IX-07/08), contact, navigation and semantic content. Keep evidence-linked approach concise; chronology accurate; no unnecessary personal content.

**P4.2 Case studies**: create all five independent pages with appropriate narrative depth, role/status, actual contribution, links, relevant evidence and limitations. Prioritize RESORA and Alumni editorial substance without public tier labels; DeepRead independent architecture, Solyn roadmap separation, Fall Detection research. Shared layout and reusable media/metadata blocks without forcing identical sections.

**P4.3 Integration**: connect homepage, case-study navigation, responsive layouts, keyboard and static fallback. Check direct refresh/back, representative project selection, build/type check. Stop for owner review of full content structure; unresolved assets recorded rather than invented.

P4.1 and P4.2 are implemented: evidence-linked stages, experience register, GitHub contact, and five text-first narratives. P4.3 passed type, format, build, and representative Chromium checks, including keyboard, touch, no-JS fallback, and direct case-study navigation. Publication inputs remain in [CONTENT.md](CONTENT.md#6-publication-checklist).

## 6. P5 — Content and refinement

**P5.1 — Design & Experience Refinement:** adopt Architectural Blue without changing the hero geometry, formation, or fonts. Implement Built in Layers under How I Work, refine My Projects and its mobile index, add a date-scaled Experience track, and tighten public copy. Inspect desktop and mobile in a browser and stop for owner visual review.

**P5.2 — Content & Final Polish:** add About Me and primary email, enrich five case studies using owner and repository evidence, rename the research project to JULPA, and prepare optional asset slots. The owner-requested refinement is implemented: headingless introduction, five shared dimensional workflows, bottom-up work plates with original scale figures, linked Experience highlights, and section-specific scroll choreography. Keep portrait, project screenshots and Alumni HKI integration pending until approved material is supplied. Publication inputs are tracked in the [content checklist](CONTENT.md#6-publication-checklist).

## 7. P6 — Release

**P6.1 — Initial soft launch:** complete the scoped worker motion, RESORA loop, and desktop wheel refinements. Build and verify the static portfolio, routes, links, and public assets locally; document the [Vercel settings](../README.md#vercel-soft-launch). Leave pending media disabled. The Vercel-assigned URL is sufficient for a separately authorized soft launch. Verify it only after that deployment. This is not final publication approval.

**P6.2 — Final publication:** confirm production domain and final metadata/social preview, set `site` for sitemap generation, and integrate approved portrait and redacted project media plus verified HKI evidence when available. Review the asset-present rendering, permissions, description text, links, and metadata before asking for final authorization. Commit, push, and deploy only under explicit owner instruction.

## 8. Review report format (all phases)

Use a concise report: scope completed; key files/decisions; screenshots or walkthrough when visual; checks and outcomes; blockers or owner inputs; proposed next phase and stop point. Include commit message suggestion if requested, but do not commit automatically. Prefer one review per phase except P3 visual iteration when necessary. No manufactured test counts or requirement traceability spreadsheets.

## 9. Current gate

The refined P5.2 build passed type, format, and diff checks and local production Chromium verification at 1440/768/390/360 px. Browser checks covered all five workflows, all four layers, motion independent of selection, live reduced motion, no JavaScript, timeline anchors, contact copy, and case-study navigation. Local review captures and recording are in `.playwright/p5.2-final/` (ignored by Git).

Stop at the P6.1 pre-deployment gate. The motion and route checks and Vercel preparation are local only. Evidence is in `.playwright/soft-launch/` (ignored by Git). No commit, push, or deployment is authorized. Approved media, public Alumni source links if available, HKI evidence, and final release metadata remain pending; they do not block an authorized media-free soft launch.
