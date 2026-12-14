# Jeremy Marcelino — Portfolio

An English, static software engineering portfolio built with Astro. See [`AGENTS.md`](AGENTS.md) for repository instructions and [`docs/ROADMAP.md`](docs/ROADMAP.md) for phase scope.

## Local development

Use a Node version compatible with `package.json` (Node 24 LTS recommended).

```sh
npm ci
npm run dev
npm run check
npm run build
```

Use `npm run preview` to serve the production build locally. `npm run format` formats `src/`; `npm run format:check` verifies it without writing changes.

## Vercel soft launch

| Setting | Value |
|---|---|
| Framework Preset | Astro |
| Root Directory | Repository root |
| Node.js Version | 24.x |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment | Leave `PORTFOLIO_APPROVED_MEDIA` unset for the soft launch |

This is a static deployment, without a Vercel server adapter or SPA rewrite. The build contains the homepage, all five case studies, and Astro’s static HTML redirect from `/work/fall-detection/` to `/work/julpa/`. Use the Vercel-assigned URL initially; do not set `site` until the production domain is confirmed. Sitemap generation is skipped until then. Verify the assigned URL after deployment is authorized; the soft launch is not final publication approval.

## Asset handoff

Place the approved portrait at `src/assets/portrait/jeremy-marcelino.jpg`. Prepare a 3:4 crop with room around the face, and retain the white background.

Upload approved project files under `src/assets/projects/` using the names below. After all matching files present in the repository have been approved for publication, set `PORTFOLIO_APPROVED_MEDIA=true` in the desired build environment and rebuild. The portrait and case studies pick up matching files automatically. When the flag is unset, About uses the monogram and project media are omitted, even if candidate files are present locally. Do not stage pending files or fill slots with dummy files. Review the asset descriptions in `src/components/ProjectMedia.astro` against the actual media before publication.

| Directory | Expected `.webp` files |
|---|---|
| `resora/` | `event-management.webp`, `qr-attendance.webp` |
| `alumni-attendance/` | `qr-check-in.webp`, `attendance-report.webp` |
| `deepread/` | `paper-library.webp`, `reading-view.webp`, `ingestion-review.webp` |
| `solyn/` | `project-workspace.webp`, `note-draft-review.webp` (development previews) |
| `julpa/` | `research-summary.webp`, `design-concept.webp` (research and proposed design only) |

Export real, approved captures at readable resolution. Remove private names, records, account details, tokens, and sensitive metadata before adding them. Provide the verified Alumni HKI certificate or Drive link separately; no certificate link appears until verified.
