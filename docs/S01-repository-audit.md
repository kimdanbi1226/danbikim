# S01 — Repository audit

Status: complete (source inspection and migration planning).
Baseline: 4b89aea8240328fd887ad9ef848c2af38e49f275 on main.
Repository: public; target hosting: GitHub Pages only.
Target URL: https://kimdanbi1226.github.io/danbikim/

## Findings
Reviewed 15 known files and three commits. Current implementation uses Next.js 16, React 19, TypeScript, app routes, shared React components and a single global CSS file. Content entries are empty. No approved contact information or CVs are present. README still recommends Vercel. No push workflow runs returned for the baseline commit. Live URL could not be verified; Pages configuration is not exposed by the available connector.

## Migration decisions
- S02 replaces app/, TSX components, lib/content.ts, package.json and tsconfig.json with independent HTML documents and static assets. Preserve Git history; retain and update documentation.
- Root pages: index.html, about.html, stories.html, works.html, lab.html, contact.html.
- Shared fragments: components/header.html and components/footer.html.
- Shared styles: assets/css/tokens.css, base.css, layout.css, components.css. Page styles: assets/css/pages/{page}.css.
- Shared JS: assets/js/main.js and components.js; page scripts under assets/js/pages/ only as needed.
- Detail pages: stories/{slug}.html, works/{slug}.html, lab/{slug}.html; templates to be implemented in S11.
- Resolve component fetches and internal links relative to the common script URL or explicit relative paths, not domain-root paths; support /danbikim/ and nested documents. Use HTTP for local preview. Reserve shared header/footer geometry before fragments load; active navigation must not change dimensions.
- Preserve prior hierarchy, responsive grid, spacing and typography as provisional design tokens. Scope page CSS to its page. Korean/Chinese support remains a future content decision; do not publish placeholder personal facts.
- No framework, build dependency, SPA routing, external hosting or credentials. Add .nojekyll in S02. Pages publishing configuration and live QA in S15.
- S01 makes documentation changes only; no runtime changes or deployment claims.

## Sequence
S01 audit; S02 structure; S03 design system; S04 shared shell; S05 Home; S06 About; S07 Stories; S08 Works; S09 Lab; S10 Contact; S11 details; S12 responsive; S13 motion; S14 SEO/accessibility; S15 Pages deployment/QA.
