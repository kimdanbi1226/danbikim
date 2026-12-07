# DANBI KIM — Static MPA

HTML, CSS and Vanilla JavaScript only. No React, Next.js, npm build or external hosting.

Six independent pages: index.html, about.html, stories.html, works.html, lab.html, contact.html.

## Preview
Run `python3 -m http.server 8000` from the repository directory and open http://localhost:8000/. HTTP is required for shared HTML fragment loading; static fallback navigation remains available.

## Deployment
GitHub Pages only: https://kimdanbi1226.github.io/danbikim/
Publish main / (root) when Pages is configured. No build required. .nojekyll is present. Pages configuration and live verification remain pending.

## Structure
Shared CSS in assets/css; page CSS in assets/css/pages; shared JS in assets/js; optional page JS in assets/js/pages; HTML fragments in components; detail directories stories/, works/, lab/. See docs/architecture.md.

S02: structural scaffolding, not final UI or approved personal content. S03 design system; S04 shared shell refinement. No private information in the public repository.
