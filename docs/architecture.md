# DANBI KIM — Static MPA architecture

Six independent HTML pages. Native links perform full document navigation. No SPA router or framework.
Shared styles: tokens.css, base.css, layout.css, components.css; page-specific CSS scoped by data-page.
S03 design system defines provisional neutral colors, rem-based typography, spacing, 12/8/4 grid, containers and common components. See S03-design-system.md.
Shared header/footer HTML fragments are loaded by a Vanilla JS module with URL resolution relative to import.meta.url; static fallback markup remains if fetch fails. S04 implements canonical fragments, matching static fallbacks, active navigation and stable shell geometry. See S04-shared-shell.md.
Detail directories stories/, works/, lab/ reserved for independent slug.html documents in S11.
Keep header/footer geometry stable across pages; active navigation does not change dimensions. Avoid global selectors in page CSS.
GitHub Pages project path /danbikim/; relative links for HTML and assets. No build or Vercel.
Final branding, real content, multilingual feature and deployment verification remain pending.
