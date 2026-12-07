# DANBI KIM — Static MPA architecture

Six independent HTML pages. Native links perform full document navigation. No SPA router or framework.
Shared styles: tokens.css, base.css, layout.css, components.css; page-specific CSS scoped by data-page.
S03 design system defines provisional neutral colors, rem-based typography, spacing, 12/8/4 grid, containers and common components. See S03-design-system.md.
Shared header/footer HTML fragments are loaded by a Vanilla JS module with URL resolution relative to import.meta.url; static fallback markup remains if fetch fails. S04 implements canonical fragments, matching static fallbacks, active navigation and stable shell geometry. See S04-shared-shell.md.
S11 implements independent reusable HTML detail templates at stories/_template.html, works/_template.html and lab/_template.html. Shared detail.css is loaded only by detail pages; templates are unlisted/noindex and contain no private data.
Keep header/footer geometry stable across pages; active navigation does not change dimensions. Avoid global selectors in page CSS.
GitHub Pages project path /danbikim/; relative links for HTML and assets. No build or Vercel.
Initial GitHub Pages deployment enabled; user confirmed the revised site is visible. Full browser/mobile QA, final branding, real content and multilingual feature remain pending.

S12 responsive policy: 12/8/4 grid at 900px and 600px; navigation switches to 3 columns at 480px and gutters reduce at 320px. Shared shell may grow for enlarged text; no document-wide overflow clipping. See S12-responsive.md.

S13 motion policy: CSS-only paint feedback, hover-capable pointers only, native same-origin cross-document view transitions where supported and motion preference permits; no navigation interception. See S13-interactions.md.

S14 SEO policy: unique metadata/canonical URLs, Home-only sitemap until content is approved; noindex on unfinished pages/templates; skip target and forced-color cues. See S14-seo-accessibility.md.

S17 content-first policy: employment portfolio grounded in lived experience. Keep the current neutral visual style; content structure and editorial approval precede final design. See S17-content-architecture.md and content-checklist.md. Release identifiers must remain consistent across navigation and assets; see cache-consistency.md.

S18 typography and editorial policy: see S18-typography-editorial.md. Existing neutral palette, font stack and shell remain; content headings and spacing are shared and optional prose blocks are supported. Item-first content does not require a fixed outline.
