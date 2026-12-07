# DANBI KIM — Static MPA

HTML, CSS and Vanilla JavaScript only. No React, Next.js, npm build or external hosting.

Six independent pages: index.html, about.html, stories.html, works.html, lab.html, contact.html. Three reusable detail templates in stories/, works/, lab/.

## Preview and static QA
Run `python3 scripts/check_site.py` (Python 3.9+), then `python3 -m http.server 8000` from the repository directory and open http://localhost:8000/. HTTP is required for shared HTML fragment loading; static fallback navigation remains available.

## Deployment
GitHub Pages only: https://kimdanbi1226.github.io/danbikim/
In Settings > Pages choose Deploy from a branch, main, / (root), Save. No build required. .nojekyll is present. Actual Pages configuration and live verification remain pending; see docs/S15-deployment-qa.md.

## Structure
Shared CSS in assets/css; page CSS in assets/css/pages; detail CSS in assets/css/detail.css; shared JS in assets/js; optional page JS in assets/js/pages; HTML fragments in components. See docs/architecture.md and S01–S15 documents.

S01–S14 code foundation completed; S15 deployment preparation and static audit recorded, live deployment and browser QA pending. Final branding and approved content are not complete. Never commit private information to this public repository.
