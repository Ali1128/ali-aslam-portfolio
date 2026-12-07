# Ali Aslam Portfolio

Static GitHub Pages portfolio for Ali Aslam, focused on media operations systems, creative production, production workflow design, browser automation, media asset management and AI-assisted workflow experimentation.

The portfolio uses plain HTML, CSS and vanilla JavaScript. There is no framework, backend or package install. The generator in `scripts/generate-portfolio.mjs` rebuilds the pages, copies every required public demo and image, validates local references and fails when an asset is missing.

**Live site: <https://ali1128.github.io/ali-aslam-portfolio/>**

Repository: <https://github.com/Ali1128/ali-aslam-portfolio>

## Projects

| Project | What it is | Links |
| --- | --- | --- |
| Media Inventory Operations Console | Season inventory search, hydration, export and confirmed asset actions | [Case study](https://ali1128.github.io/ali-aslam-portfolio/projects/media-inventory-console/) · [Code](https://github.com/Ali1128/media-inventory-console) · [Live demo](https://ali1128.github.io/ali-aslam-portfolio/demos/media-inventory-console/) |
| Asset Status Reconciliation | Checks completed ingest state against tracker requirements and updates only verified matches | [Case study](https://ali1128.github.io/ali-aslam-portfolio/projects/asset-reconciliation/) · [Code](https://github.com/Ali1128/asset-status-reconciliation) · [Live demo](https://ali1128.github.io/ali-aslam-portfolio/demos/asset-status-reconciliation/) |
| VMAF Video Quality Check | Objective source-versus-transcode comparison with review ranges and sync checks | [Case study](https://ali1128.github.io/ali-aslam-portfolio/projects/video-version-comparison/) · [Code](https://github.com/Ali1128/vmaf-video-quality-check) |
| Anime OP/ED Timecodes | Candidate opening and ending boundaries with human approval before final timestamps | [Case study](https://ali1128.github.io/ali-aslam-portfolio/projects/op-ed-detection/) · [Code](https://github.com/Ali1128/anime-op-ed-timecodes) |
| K-TKD One | Trilingual (English, Korean, Spanish) operations app for a network of Taekwondo studios | [Case study](https://ali1128.github.io/ali-aslam-portfolio/projects/ktkd-one/) · [Code](https://github.com/Ali1128/ktkd-one) · [Live demo](https://ali1128.github.io/ali-aslam-portfolio/demos/ktkd-one/) |
| Instructional Keyframes | Computer-vision experiment that picks representative instructional frames from martial-arts videos | [Case study](https://ali1128.github.io/ali-aslam-portfolio/projects/ktaekwondo-keyframes/) · [Code](https://github.com/Ali1128/instructional-keyframes) |

Every demo runs in the browser with fictional data. No sign-in is needed. Each Code link is a runnable repository with synthetic sample data and tests.

## File Structure

```text
.
├── index.html
├── projects.html
├── about.html
├── styles.css
├── script.js
├── projects/
│   ├── media-inventory-console/
│   ├── asset-reconciliation/
│   ├── video-version-comparison/
│   ├── op-ed-detection/
│   ├── ktkd-one/
│   └── ktaekwondo-keyframes/
├── assets/
│   ├── data/
│   ├── code/
│   ├── images/
│   └── operations-overlay-portfolio-mockup.html
├── docs/
├── demos/
└── scripts/
```

Older draft project pages may remain in `projects/*.html` while the public navigation uses the route folders above.

## Run Locally

Open `index.html` directly, or run a static server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Mock Demos

The interactive demos are public reconstructions with fictional internal-tool data. The Browser-Side File Linking Search iteration is preserved inside the Media Inventory Console case study. Demonstration metrics and timecodes are labeled as fictional values.

- Inventory demo data is embedded in `script.js` and mirrored in `assets/data/demo-inventory.json`.
- Reconciliation fixture rows are mirrored in `assets/data/reconciliation-fixtures.json`.
- Sanitized code examples are collected in `assets/code/sanitized-excerpts.md`.
- K-TKD One uses fictional students, numbers and values only, plus authorized public K-Taekwondo details and earlier public calendar imagery. No private hosts, project identifiers or records are included.
- The K-TKD One platform tour images are redrawn mockups with fictional data. Their source is `scripts/mockups/ktkd-one/`: run `node scripts/mockups/ktkd-one/render.mjs` (needs Playwright), then `python3 scripts/mockups/ktkd-one/optimize.py` to refresh the WebP files in `scripts/source-assets/images/ktkd-one/`.

## Add Or Update A Project

1. Update the project object in `scripts/generate-portfolio.mjs`.
2. Run `node scripts/generate-portfolio.mjs`.
3. Review the generated page under `projects/<slug>/index.html`.
4. Test links, responsive layout and demo interactions.

## Public Links

The portfolio includes LinkedIn and GitHub links. The plain-text resume contains no name, email, phone number, social profile or other direct contact information.

## Deployment

This repo is GitHub Pages compatible. Commit the static files and configure Pages to serve the repository root from the selected branch.

## Privacy And Sanitization

Do not commit credentials, browser session files, private screenshots, private API details, employee data, unreleased title information, private Airtable identifiers, Cloudflare configuration or private Softr settings. Use `reference-private/` locally for non-public source material; it is ignored by Git.

See `docs/privacy-and-sanitization.md` and `SECURITY.md`.

## AI Collaboration Disclosure

Codex, Gemini and Claude Code supported iterative development, debugging, interface prototyping and code refinement. Ali defined the production problems, workflow architecture, domain logic, validation requirements and operational testing.
