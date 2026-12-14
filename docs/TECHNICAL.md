# Technical Specification

Version 0.1 · Static Astro architecture · 2026-12-01

## 1. Repository baseline

Repository: https://github.com/solc1us/portfolio (`main`). Treat `package.json`, `package-lock.json`, and the active config as version and command sources. Use a compatible Node runtime and npm; setup is in `README.md`.

`astro.config.mjs` integrates Svelte, sitemap, and Tailwind. Output is static, with no server adapter. Set `site` once the production domain is confirmed.

## 2. Architecture and boundaries

Static Astro HTML + CSS + selectively hydrated Svelte islands. No runtime backend/API, auth, database, CMS, secrets, live data fetching from showcased products, React integration, or server rendering adapter. Content and approved media ship with the build; all published routes are pre-rendered. Use Astro layout/components for semantic markup and editorial content; Svelte only when meaningful reactive state is required. GSAP handles complex choreography, CSS handles simple transitions. All essential content and links render in HTML before client JS. Do not hydrate entire site as one SPA.

```text
Typed local content + approved assets
  -> Astro routes and layouts (static generation)
     -> semantic HTML, CSS, metadata, native links
     -> scoped Svelte islands (selection, disclosure, interactive views)
        -> GSAP/SVG/CSS motion (progressive enhancement)
  -> dist/ -> static hosting
```

Hybrid navigation: native section anchors and real project URLs. Optional page-transition enhancement only after baseline works. Verify the installed Astro API before using view transitions or navigation hooks; native navigation is sufficient. No global store unless a real cross-island requirement is established.

## 3. Proposed file organization

Adapt to the existing scaffold; create only folders used by actual implementation.

```text
portfolio/
  AGENTS.md
  docs/                     # decision and content source of truth
    PRD.md
    CONTENT.md
    DESIGN.md
    INTERACTIONS.md
    TECHNICAL.md
    ROADMAP.md
  src/
    pages/
      index.astro
      work/[slug].astro     # getStaticPaths from local project records
      404.astro
    layouts/
      BaseLayout.astro
      CaseStudyLayout.astro
    components/             # Astro markup, nav, footer, media, editorial blocks
    islands/                # WorkArchive, Practice, Journey as needed
    content/                # typed project and experience records or collections
    assets/                 # approved images, diagrams, local fonts as appropriate
    styles/                 # global CSS, tokens, motion rules
    scripts/                # scoped GSAP setup, shared motion helpers if warranted
  public/                   # favicon, approved resume, static share assets
  astro.config.mjs
  svelte.config.js
  tsconfig.json
  package.json
  package-lock.json
```

Do not create a parallel content CMS, giant universal component abstraction, or runtime route registry. Prefer plain typed modules for five projects; Astro content collections are optional if narrative content benefits from Markdown/MDX. Do not add MDX unless necessary. Use `getStaticPaths()` for static case-study routes and derive links from stable slugs. `src/content/projects.ts` holds shared project identity, archive evidence, and vision; `src/content/caseStudies.ts` holds route-only narrative and links, keyed by project slug and not sent to the archive island. `CaseStudyLayout.astro` renders shared metadata and varied sections. `WorkflowDiagram.svelte` renders five typed workflows from `src/content/workflows.ts`, with archive state handled by `WorkArchive.svelte` and static case-study markup enhanced separately. `EngineeringApproach.svelte` owns plate selection, with pure SVG artwork in `LayerDrawing.svelte`. `ProfessionalJourney.astro` builds the shared date scale and native links at build time; a small script mirrors the active entry across track and details. `WorkArchive.svelte` shares one selection state between the desktop index and narrow-screen native select.

## 4. Content model

The record shapes are defined in `src/content/projects.ts`, `src/content/caseStudies.ts`, and `src/content/profile.ts`. Keep archive evidence, editorial narrative, and planned product vision distinct. `AboutMe.astro` and `ProjectMedia.astro` discover optional local image files at build time using `import.meta.glob` and load them through Astro Image only if `PORTFOLIO_APPROVED_MEDIA=true`. Leave this flag unset for the initial soft launch; pending files at the existing paths must not enter the static output or get staged. Without approved assets, About Me uses a non-photographic monogram and case studies omit the media section. The [README asset handoff](../README.md#asset-handoff) documents exact names.

Treat absent fields as absent; optional links omitted, not `#` placeholders. Require unique slugs/section IDs and correct route links. Zero evidence views render the complete project summary only (plus separately labeled vision when available); one renders inline without a switch; two or more support a P3 switch that defaults to the first view. Never render an empty evidence panel, disabled switch or fabricated media. Text-first evidence and factually supported simplified diagrams are valid; product vision is not evidence of implementation. Project order is explicit; no public priority enum or tier label needed. Evidence descriptions must be renderable as text without visual-only interaction. Asset registry can use Astro image imports and serializable optimized URLs for islands. Avoid passing component instances, functions, or nonserializable values as hydration props. Public content is derived from `CONTENT.md`; internal TODOs remain out of rendered copy. Experience entries store date bounds as year or year-month plus the original display range. A missing end marks an ongoing role. Preserve the source precision in public dates; the timeline plots year-only entries at the start of their stated year. Keep contact data in `profile.ts`; `Contact.astro` uses a small bundled Clipboard API script without adding an island. `/work/fall-detection/` redirects to `/work/julpa/`; JULPA is the only indexed project for that case study.

## 5. Styles, assets and rendering

CSS custom properties are source of truth for color, typography, spacing, layout and motion. Tailwind 4 utilities consume tokens where practical; custom CSS for editorial layouts, SVG styling and animation. No default UI kit or shadcn. Use CSS media queries for reduced motion and fine-pointer capability. Use semantic markup, actual buttons/anchors, correct heading hierarchy, skip link, visible focus, and accessible labels. Do not add ARIA roles where native semantics suffice.

Use local approved images; optimize with Astro image tooling or appropriate static variants, set width/height/aspect ratio and sensible sizes; lazy-load noncritical media. Do not lazy-load primary LCP image if one is used. Prefer SVG for diagrams and hero; Canvas 2D only when justified, with bounded resolution/device pixel ratio and static fallback. Limit font weights and use licensed fonts with fallback. No base64-embedded giant imagery, unnecessary remote media, video autoplay, or unapproved real user data. Hero/portfolio illustrations must not be mistaken for actual project screenshots. Keep public repo free of internal screenshots and confidential evidence; sanitize before adding any file, not just before deployment.

## 6. Animation architecture

Use Svelte state for selection and supported view; scope animation to DOM component lifecycle (`onMount`/cleanup or appropriate Svelte 5 lifecycle). Start visible and only add optional motion enhancement after successful initialization. Register GSAP plugins needed by a specific component. Maintain one timeline per interaction or explicit cancellation strategy; avoid duplicate ScrollTrigger instances, unbounded requestAnimationFrame, or event listeners retained after unmount. Use `gsap.matchMedia()` or equivalent for responsive/reduced-motion conditions; revert on cleanup. `smoothWheel.ts` integrates Lenis 1.3.29 with the GSAP ticker and ScrollTrigger for desktop wheel input only. It leaves native navigation and touch intact and removes its ticker and instance when the page exits or its media queries stop matching. `ambientMotion.ts` owns shared visibility, reduced-motion and manual pause policy for the four scoped worker timelines in `workerMotion.ts` and the RESORA loop in `ResoraLoop.svelte`. Only the RESORA case-study figure hydrates for continuous motion; other case-study figures remain static with a one-shot enhancement. `homeChoreography.ts` scopes section reveals to homepage markup. The archive and case study use a shared `workflowMotion.ts` helper; plate assembly uses wrappers separate from selection transforms. Reduced-motion contexts leave the visible markup intact, and no animation owns navigation or selection. Details and fallback contracts are in `INTERACTIONS.md`.

## 7. Build, scripts and tools

Run the existing check (Astro and Svelte), format check, and build scripts listed in `README.md`. Use the installed Astro CLI's supported dev/preview options and Playwright for targeted browser review. Diagnose tooling failures before changing dependencies; do not add a test framework for checks the existing tools cover.

Skills: read applicable local `.agents/skills/*/SKILL.md` and framework docs for the current task. frontend-design for composition; relevant gsap-* for motion; playwright-cli for browser feedback; web-design-guidelines for final usability. Skills are supplementary, not authority to override portfolio decisions or execute unrelated actions. Do not install new skills/packages without a concrete need and owner approval.

## 8. SEO, deployment and release

Static output `dist/`. Use the [Vercel soft-launch settings](../README.md#vercel-soft-launch). Leave `site` unset until domain confirmation; keep the static JULPA legacy redirect. Final release is a separate approval gate for metadata and media. No server-side contact form; approved email/link only. Provide title/description per route, OG/social preview with real/approved imagery, canonical URL after domain established, sitemap integration and favicon. Avoid exposing placeholders in published metadata. Confirm project links and direct refresh of static routes; handle 404 and navigation back. No tracking by default. The public email is owner-approved. Domain, hosting provider, LinkedIn, résumé and optional portrait remain owner inputs. Deployment requires explicit authorization; build verification is not deployment.

## 9. Verification standard

Use `npm run check` and `npm run build` when implemented, and targeted browser review with Playwright. Representative desktop 1440 px, tablet ~768 px, mobile 390 px and narrow 360 px; verify overflow, real long titles, keyboard/focus, reduced motion, project switching, direct case-study URLs, navigation/back, console errors and asset loading. Test static fallback where feasible. Inspect screenshots rather than merely collecting them. During P3 prioritize signature visual quality and state correctness. At release run link/metadata checks, privacy review, and a lightweight performance check. Record exact commands and limitations; no fabricated pass. Field Core Web Vitals require actual field data; lab results only preliminary. No exhaustive QA gates for each small visual change.
