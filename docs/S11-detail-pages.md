# S11 — Content detail pages

Three standalone HTML templates: stories/_template.html (essay), works/_template.html (case study), lab/_template.html (project documentation). They reuse the same header/footer and fallback structure as top-level pages, with ../ paths and aria-current=location for the parent menu. No framework, routing layer or extra detail JS. Shared detail.css is scoped to body[data-detail]; existing listing pages and global CSS remain unchanged.

Each template includes breadcrumb, title, metadata, optional cover placeholder, semantic sections and a return link. Works/Lab include native anchor tables of contents. Stories uses 720px reading width; Works/Lab outer article max 960px with 720px text. Template HTML is public, unlisted and noindex, not access-controlled. No fictional content, broken image or demo links. Copy to approved slug, replace instructional text, remove template notice/noindex only upon publication and update the listing card and count. See section README files.

Source/commit checks are distinct from browser and live deployment QA.