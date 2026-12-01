# Living Studio — Design Specification

Version 0.3 · Architectural Blue and P5.1 visual refinement

## 1. Creative direction

**Living Studio — Software as Architecture.** Personal Studio provides the context; Living Architecture provides the visual and interaction language. Software is a structure shaped by decisions, components, and relationships. Visitors can see the work from the outside (product and context) and inside (engineering, delivery, or research evidence).

The website should feel like an independent engineering studio: contemporary editorial composition, technical precision, restrained material texture, and purposeful, expressive motion. It is neither an architecture firm's website nor a literal blueprint, terminal, fake desktop, or SaaS dashboard. The concept is an internal design guide, not necessarily a public brand name.

### Hierarchy of experience

1. Professional identity and actual work are the first layer, always legible.
2. Hero and Work Archive provide the strongest visual and interactive signatures.
3. Engineering Practice and Journey provide substance with lighter interaction.
4. Case studies become more restrained and evidence-driven; Contact closes with clarity.

The public title is Software Engineer. Use copy in `CONTENT.md`; avoid changing factual content to suit a visual concept. A single My Projects collection has no visible flagship/featured/research tiers. Establish semantic emphasis by default order, strength of evidence, editorial sequencing, and appropriate depth, not oversized cards or priority badges.

## 2. Reference library and usage

References inform decisions, not a collage of styles. Use original implementation and approved assets; inspect licensing before incorporating third-party code, fonts or assets. No purchases or copying gated/proprietary components are implied. The references were discussed from public pages/catalogues; live interaction, performance, and exact implementation details have not been independently tested. Check current pages when implementing; don't fabricate component paths or assume availability.

| Responsibility | Reference | URL | Borrow | Do not borrow |
|---|---|---|---|---|
| Primary | Resanso | https://www.resanso.dev/ | Exploration, journey, project storytelling | Investigation-board theme or copied layout |
| Primary | Brittany Chiang | https://brittanychiang.com/ | Professional hierarchy, easy scanning, direct navigation | Identical sidebar, palette or entire layout |
| Primary | Dennis Snellenberg | https://dennissnellenberg.com/ | Motion orchestration, transitions, project previews | Motion that obstructs reading |
| Secondary | Tamal Sen | https://tamalsen.dev/ | Technical identity and strong opening | Generic coding decoration |
| Secondary | Piers Olenski | https://piersolenski.com/ | Professional project presentation | Copied case-study compositions |
| Secondary | Giats | https://giats.com/ | Experimental visual exploration | WebGL solely for spectacle |
| Component inspiration | Bencho | https://bencho.dev/ | Line Sphere, Blueprint Loader, Card Stack, Spec Inspector, Hub Diagram, Line Sidebar as behavior references | Direct React transplant or paid component recreation |
| Component inspiration | Arc UI | https://uiarc.dev/ | Animated tabs, functional layout morphing, timeline | Generic component-kit appearance |
| Component inspiration | affectUI | https://affectui.com/ | Agent Graph / Agent Loop as visual system and process references | Implying fictional AI or system relationships are real |
| Component inspiration | Kobra Systems | https://kobra.systems/ | Morphing icons, halftone texture, media interaction | Decorative motion everywhere |
| Component inspiration | BoardUI | https://boardui.com/ | Information hierarchy, technical metadata, token consistency | Dashboard-like composition on homepage |

Additional implementation references: https://tympanus.net/codrops/, https://gsap.com/showcase/, https://blog.olivierlarose.com/, https://www.osmo.supply/, https://www.landing.love/. Browse selectively in response to a defined design problem.

## 3. Design system baseline

### Color and materials

Architectural Blue supersedes the P3 olive palette. Contemporary Editorial still informs type and asymmetry; Digital Architecture informs motion depth. The optional light canvas `#E3E9F0` is reserved, not shipped as a second theme.

| Token | Hex | Role |
|---|---|---|
| `--color-canvas` | `#11151C` | Main background |
| `--color-surface` | `#1D2632` | Inset surfaces |
| `--color-ink` | `#ECEDF0` | Primary text |
| `--color-muted` | `#A1ADBD` | Secondary text |
| `--color-accent` | `#91B6E5` | Selection and focus |
| `--color-accent-strong` | `#6695D0` | Active linework and duration bars |
| `--color-line` | `#303D4D` | Borders and separators |
| `--color-architectural` | `#526E90` | Artwork guides and diagram geometry |

Contextual work accents: RESORA `#91B6E5`, Alumni `#89CFC8`, DeepRead `#D1BA95`, Solyn `#B6A9D4`, Fall Detection `#CAA49B`. They may tint preview backgrounds, diagrams, and small labels; do not recolor the entire page or override readable foregrounds. Verify contrast in real combinations. Use linework and quiet grain/grid sparingly (not across all text); no glow or heavy gradient as a default. Project imagery can retain its own original colors.

### Typography

The approved P3 pairing is Space Grotesk for display and detail labels, and Manrope for body text. Both are self-hosted and licensed. IBM Plex Mono was evaluated and is not shipped. Scale targets:

- Display hero: `clamp(3rem, 8vw, 7.5rem)` adjusted to name length; avoid clipping and decorative all-caps for long prose.
- Section display: `clamp(2rem, 4vw, 4rem)`; case-study title may use a distinct editorial scale.
- Body: 16–18 px, 1.55–1.7 line-height; reading columns approximately 60–75 characters.
- Metadata: 12–14 px for short labels; use normal case and larger text for the values.
- Large headings use intentional tracking and wrapping; no arbitrary oversized typography hiding meaning.

### Layout and components

Use a 12-column desktop grid, reduced to 8/4 columns as appropriate. Proposed max content width 1280–1440 px and fluid gutters 20–72 px; section spacing about 72–144 px according to composition. Use 4/8 px spacing rhythm, align baselines, and allow deliberate asymmetry. Desktop target around 1440 px; tablet around 768–1024 px; mobile 360–430 px. Breakpoints follow content, not device names. Surfaces primarily square or subtly rounded (0–8 px). Avoid wrapping every element in a card; favor line dividers, typography, and actual media. Strong visible focus, readable hover and selected states, touch targets ideally at least 44 px. No custom cursor replacing the default pointer.

## 4. Experience architecture

Hybrid structure: a continuous homepage with direct anchor navigation plus individual project pages. One coherent experience, not two modes. Native navigation: Projects, How I Work, Experience, Contact. Header wordmark/name returns home. Keep browser history and native scrolling. Public labels must remain understandable even if internal section names differ.

### 4.1 Entrance (hero)

Content: full name, Software Engineer, product-minded line, direct Work link, contact/navigation access. The desktop composition balances expressive typography with one original layered architectural structure. It may be an isometric stack or constructed line system, not a stock rotating sphere. Animate construction once on entry while text is already visible. Pointer response adds perspective/depth, not a pointer-following gimmick. A short scroll-linked transformation may guide attention toward Work; avoid pinned/blocked opening or long intro loader. Mobile uses simpler responsive geometry, no hover dependency. Photo is optional, absent by default until the owner supplies one. Hero is one main gesture, not a collection of effects.

### 4.2 Work Archive (primary interactive section)

My Projects pairs a numbered desktop index with a larger editorial preview. Start at RESORA. Each selection gets an accent-led title and status; summary, role, evidence, and case-study link sit on the open canvas. Add approved imagery into the composition in P5.2, not a reserved empty image frame. Selection is explicit; preview transitions follow the direction of selection.

The inside/outside metaphor is a **contextual evidence switch**, not a forced binary UI for every project. A visible control may show Product / Workflow (RESORA), Product / Engineering (Alumni and DeepRead), or Research / Approach (Fall Detection) when both views are supported. Render a single supported view inline; with no evidence, keep the project summary without a switch. Present Solyn's product vision separately from any implementation evidence. Label diagrams as actual or simplified, or as planned when illustrating the separate product vision. Diagrams must convey genuine relationships, not decorative fake architecture. Provide an equivalent text summary.

Mobile and tablet: a native project picker sits directly above the selected preview. The static fallback lists all five project links and summaries. No drag-only navigation or scroll hijacking.

### 4.3 How I Work — Built in Layers

Four stacked isometric plates carry the entrance's architectural language into a smaller interactive drawing. Understand, Design, Engineer, and Deliver are the plates, not a separate numbered menu. Selection emphasizes a plate and updates a concise practice description beside the drawing on wide screens or below it on smaller screens. No project links or evidence panels.

### 4.4 Professional Journey

A shared date axis shows parallel duration bands for all six roles and education, with arrows for ongoing periods. Native links jump from a track row to its full entry in the editorial list. The track sits beside the heading on wide screens and below it on smaller screens. Full dates, roles, and responsibilities remain visible without interaction.

### 4.5 Connection

Finish with expressive but uncluttered copy, approved contact paths, GitHub, LinkedIn/resume if provided, and a direct way back to Work/top. No unnecessary form, artificial availability badge, or invented social links. Copy-email interaction only if a real email is supplied.

### 4.6 Project case studies

Each route is shareable and understandable in isolation. Hero/overview shows title, short problem statement, role, status, context, and actual image/evidence if available. Use a flexible editorial reading layout: problem, individual contribution, product approach, engineering decisions, evidence, outcome/limitations as appropriate. Put actual work before lengthy tech-stack lists. Long pages may use a sticky table of contents; mobile collapses to accessible anchor links. Galleries and diagrams enhance, not obscure, information. Navigation includes home/work and optional next/previous case study. No mandatory scroll sequence. RESORA gets workflow/delivery emphasis; Alumni gets collaborative delivery and verified modules; DeepRead gets independent architecture and classification; Solyn clearly separates implementation and vision; Fall Detection focuses on research. Do not use generic mock dashboards as actual imagery.

## 5. Motion and interaction language

Four verbs: Construct (formation), Transform (state/layout change), Connect (relationships), Reveal (progressive information). Use a consistent easing and timing vocabulary from `INTERACTIONS.md`. Motion hierarchy: one expressive hero, strong work preview transformation, restrained practice/journey, minimal reading-page motion. Avoid every heading sliding in, constant marquees, simultaneous competing animations, scroll hijacking, artificial preloader, excessive parallax, glitch effects, gradient blobs, ubiquitous glassmorphism, and animated cursor trails. Make visible content independent of successful GSAP initialization.

## 6. Design review gates

P3 prototype is the first real visual decision gate. Provide desktop and mobile browser screenshots, a live walkthrough of the hero and work index, evidence-switch behavior, reduced-motion test, and at least one representative project layout direction. Evaluate type scale with real names/long project titles and real images where available. Owner must assess visual identity, readability, animation feel, and whether the inside/outside metaphor actually improves exploration. If the hero or archive feels like a generic template, iterate those before building remaining sections. Do not compensate by adding more effects.

The owner approved P4 as the functional baseline and directed the P5.1 palette and section refinements. P3 hero geometry, formation, and typography stay intact. Review the P5.1 browser output before adding approved media and final polish in P5.2.
