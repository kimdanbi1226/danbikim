# DANBI KIM — Static MPA

HTML, CSS and Vanilla JavaScript only. No React, Next.js, npm build or external hosting.

Six independent pages: index.html, about.html, stories.html, works.html, lab.html, contact.html. Three reusable detail templates in stories/, works/, lab/.

## Preview and static QA
Run `python3 scripts/check_site.py` (Python 3.9+), then `python3 -m http.server 8000` from the repository directory and open http://localhost:8000/. HTTP is required for shared HTML fragment loading; static fallback navigation remains available.

## Deployment
GitHub Pages only: https://kimdanbi1226.github.io/danbikim/
In Settings > Pages choose Deploy from a branch, main, / (root), Save. No build required. .nojekyll is present. GitHub Pages has been enabled and the user confirmed the revised site is visible. Full browser and mobile QA remain pending; see docs/S15-deployment-qa.md and docs/cache-consistency.md.

## Structure
Shared CSS in assets/css; page CSS in assets/css/pages; detail CSS in assets/css/detail.css; shared JS in assets/js; optional page JS in assets/js/pages; HTML fragments in components. See docs/architecture.md and S01–S15 documents.

S01–S15 foundation and initial deployment, followed by hierarchy and release-consistency refinements. S16 positioning: employment portfolio grounded in lived experience. S17 content architecture and editorial rules: see docs/S17-content-architecture.md and docs/content-checklist.md. Final visual design deferred; approved content and full QA pending. Never commit private information to this public repository.
