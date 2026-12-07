# DANBI KIM — Static MPA architecture

Six independent HTML pages. Native links perform full document navigation. No SPA router or framework.
Shared styles: tokens.css, base.css, layout.css, components.css; page-specific CSS scoped by data-page.
Shared header/footer HTML fragments are loaded by a Vanilla JS module with URL resolution relative to import.meta.url; static fallback markup remains if fetch fails. S04 will refine shared components and layout.
Detail directories stories/, works/, lab/ reserved for independent slug.html documents in S11.
Keep header/footer geometry stable across pages; maintain typography and spacing tokens centrally in S03. Avoid global selectors in page CSS.
GitHub Pages project path /danbikim/; relative links for HTML and assets. No build or Vercel.
S02 is structural only; no final design, real content, multilingual feature or deployment verification yet.
