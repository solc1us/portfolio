# Technical Specification

Version 0.1 · Static Astro architecture · 2026-12-01

## 1. Repository baseline

Repository: https://github.com/solc1us/portfolio (main). Scaffold was inspected during discovery, not executed. Reinspect current files before implementation; the lockfile and actual manifests take precedence over version examples in this document.

Observed `package.json`: Astro `^7.4.13`, `@astrojs/svelte ^9.1.6`, Svelte `^5.59.2`, Tailwind `^4.3.5` with `@tailwindcss/vite`, GSAP `^3.15.1`, Lenis `^1.3.29`, `@astrojs/sitemap ^3.7.6`, strict Astro TypeScript config; Astro/Svelte checking and Prettier dependencies installed. Node engine `>=22.23.4` as observed; use a compatible installed runtime (Node 24 LTS proposed), do not downgrade/pin versions blindly. npm and committed `package-lock.json`. No new dependency is required for the planned prototype.

`astro.config.mjs` integrates Svelte, sitemap, and Tailwind Vite plugin. No server adapter is required. `site` must be set when the production domain is confirmed. Existing scripts observed: `dev`, `build`, `preview`, `astro`. `check`, `format` and formatter config should be reconciled during P2 rather than assuming they already exist. Skills folder observed with frontend-design, seven GSAP skills, playwright-cli, and web-design-guidelines (nine entries in skills lock, plus local Playwright skill). Browser binary and local setup have not been verified.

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

Do not create a parallel content CMS, giant universal component abstraction, or runtime route registry. Prefer plain typed modules for five projects; Astro content collections are optional if narrative content benefits from Markdown/MDX. Do not add MDX unless necessary. Keep project data reusable between archive and detail pages, with presentation kept separate. Use `getStaticPaths()` for dynamic static routes; derive links from stable slugs.

## 4. Content model

A simple TypeScript model should encode allowed project statuses and evidence types, with no fake defaults. Example contract (illustrative, adapt naming to actual code):

```ts
type EvidenceKind = 'product' | 'workflow' | 'engineering' | 'development' | 'research' | 'approach';
type EvidenceState = 'actual' | 'simplified';
interface EvidenceView {
  kind: EvidenceKind;
  label: string;
  state: EvidenceState;
  description: string;
  assetKey?: string; // approved local asset registry key, not a fabricated URL
  diagramKey?: string;
}
interface Project {
  slug: string;
  title: string;
  shortTitle?: string;
  subtitle: string;
  role: string;
  status: string;
  period?: string;
  context?: string;
  summary: string;
  accent: string;
  views: EvidenceView[]; // ordered; may be empty
  vision?: string; // explicitly labeled product vision, never evidence
  sections: { id: string; heading: string; paragraphs: string[] }[];
  stack?: string[];
  links?: { label: string; href: string }[];
}
```

Treat absent fields as absent; optional links omitted, not `#` placeholders. Require unique slugs/section IDs and correct route links. Zero evidence views render the complete project summary only (plus separately labeled vision when available); one renders inline without a switch; two or more support a P3 switch that defaults to the first view. Never render an empty evidence panel, disabled switch or fabricated media. Text-first evidence and factually supported simplified diagrams are valid; product vision is not evidence of implementation. Project order is explicit; no public priority enum or tier label needed. Evidence descriptions must be renderable as text without visual-only interaction. Asset registry can use Astro image imports and serializable optimized URLs for islands. Avoid passing component instances, functions, or nonserializable values as hydration props. Public content is derived from `CONTENT.md`; internal TODOs remain out of rendered copy. Experience entries should support overlapping date ranges; preserve actual display date strings. Store contact links separately.

## 5. Styles, assets and rendering

CSS custom properties are source of truth for color, typography, spacing, layout and motion. Tailwind 4 utilities consume tokens where practical; custom CSS for editorial layouts, SVG styling and animation. No default UI kit or shadcn. Use CSS media queries for reduced motion and fine-pointer capability. Use semantic markup, actual buttons/anchors, correct heading hierarchy, skip link, visible focus, and accessible labels. Do not add ARIA roles where native semantics suffice.

Use local approved images; optimize with Astro image tooling or appropriate static variants, set width/height/aspect ratio and sensible sizes; lazy-load noncritical media. Do not lazy-load primary LCP image if one is used. Prefer SVG for diagrams and hero; Canvas 2D only when justified, with bounded resolution/device pixel ratio and static fallback. Limit font weights and use licensed fonts with fallback. No base64-embedded giant imagery, unnecessary remote media, video autoplay, or unapproved real user data. Hero/portfolio illustrations must not be mistaken for actual project screenshots. Keep public repo free of internal screenshots and confidential evidence; sanitize before adding any file, not just before deployment.

## 6. Animation architecture

Use Svelte state for selection and supported view; scope animation to DOM component lifecycle (`onMount`/cleanup or appropriate Svelte 5 lifecycle). Start visible and only add optional motion enhancement after successful initialization. Register GSAP plugins needed by a specific component. Maintain one timeline per interaction or explicit cancellation strategy; avoid duplicate ScrollTrigger instances, unbounded requestAnimationFrame, or event listeners retained after unmount. Use `gsap.matchMedia()` or equivalent for responsive/reduced-motion conditions; revert on cleanup. No global smooth scrolling by default. Lenis is installed but activation is conditional on prototype quality and accessibility; use a single ticker, honor native anchors and keyboard, disable when reduced motion. Details and fallback contracts in `INTERACTIONS.md`.

## 7. Build, scripts and tools

Reinspect manifest and use existing commands. If missing, add useful local scripts in P2 after verifying compatibility:

```bash
npm ci
npm pkg set 'scripts.check=astro check'
npm pkg set 'scripts.format=prettier --write src'
npm pkg set 'scripts.format:check=prettier --check src'
npm run check
npm run build
npm run dev
```

Add `svelte-check` once Svelte islands exist. Configure Prettier Astro/Svelte plugins and overrides as needed; avoid reformatting vendored `.agents` skills or lockfiles unintentionally. If a script fails due to version/tooling, diagnose and report before changing dependencies. Do not treat a command proposal as tested. Use repo's documented Astro background commands only after confirming installed CLI support; normal dev script is fallback. Use Playwright CLI skill and available Chromium for interactive checks/screenshots. No need for a separate comprehensive automated test framework unless repeated state defects warrant it.

Skills: read applicable local `.agents/skills/*/SKILL.md` and framework docs for the current task. frontend-design for composition; relevant gsap-* for motion; playwright-cli for browser feedback; web-design-guidelines for final usability. Skills are supplementary, not authority to override portfolio decisions or execute unrelated actions. Do not install new skills/packages without a concrete need and owner approval.

## 8. SEO, deployment and release

Static output `dist/`. Proposed Vercel static hosting; configure correct build/output settings and site URL after domain confirmation. No server-side contact form; approved email/link only. Provide title/description per route, OG/social preview with real/approved imagery, canonical URL after domain established, sitemap integration and favicon. Avoid exposing placeholders in published metadata. Confirm project links and direct refresh of static routes; handle 404 and navigation back. No tracking by default. Domain, hosting provider, public email, LinkedIn, resume and optional portrait remain owner decisions. Deployment requires explicit authorization; build verification is not deployment.

## 9. Verification standard

Use `npm run check` and `npm run build` when implemented, and targeted browser review with Playwright. Representative desktop 1440 px, tablet ~768 px, mobile 390 px and narrow 360 px; verify overflow, real long titles, keyboard/focus, reduced motion, project switching, direct case-study URLs, navigation/back, console errors and asset loading. Test static fallback where feasible. Inspect screenshots rather than merely collecting them. During P3 prioritize signature visual quality and state correctness. At release run link/metadata checks, privacy review, and a lightweight performance check. Record exact commands and limitations; no fabricated pass. Field Core Web Vitals require actual field data; lab results only preliminary. No exhaustive QA gates for each small visual change.
