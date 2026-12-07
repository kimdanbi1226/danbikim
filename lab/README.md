# Lab — personal project content contract

Lab is for personal products, AI experiments and self-directed technical exploration. Stories contains lived memories; Works contains professional work and explicitly labeled job samples. Only approved public content belongs in this repository.

## Categories and lifecycle
Categories: ai (AI 활용·실험), web (웹·서비스 개발), other (기타 개인 프로젝트). Status: planning (기획 중), in-progress (진행 중), released (공개·운영 중), completed (완료), paused (중단·보류). Use one primary category and one current status; these are separate attributes, not interchangeable. Update labels and attributes together.

## Card example (illustrative only)
Create an independent lab/{slug}.html detail page in S11 or later before adding links. Unique lowercase hyphenated slugs.
```html
<article class="content-card grid-card lab-card" data-category="web" data-status="in-progress">
  <div class="lab-meta"><span class="tag">웹·서비스 개발</span><span class="lab-project-status">진행 중</span></div>
  <h3><a href="./lab/approved-slug.html">승인된 프로젝트 제목</a></h3>
  <p class="muted">목적과 주요 기능 요약</p>
</article>
```
Optional: approved image with intrinsic dimensions and alt; verified technology stack and last-updated date. Update static count and hide the empty state when first publishing. Filters intersect category and status; static content remains readable without JS.

## Detail format (S17 simplified)
One item per page; title, classification, actual content and back link. Add role, process, outcomes, technical details, images, dates or updates only where relevant and verified. Retain existing relative paths, data-page, data-detail, and public-content safeguards. Long case studies are optional, not required.

## Updates
Add real dated entries to the updates section in lab.html using an ordered list with lab-update-list and lab-update-item. Include a time element with valid datetime and approved description; newest first. Link only to existing published detail pages. Remove empty state when entries exist.

## S11 reusable template
Copy `_template.html` to an approved slug in this same directory. Replace all instructional text, metadata, optional cover placeholder and breadcrumb label; remove the template notice and noindex meta only when ready to publish. Keep data-page and data-detail, shared shell, relative paths and detail.css. Verify all links before adding a card to the list and optionally Home. The template is public source, unlisted and noindex, not private storage. Do not put drafts or secrets in it.

## S17 simplified item-first format
One experience, work or project per detail page. Title, actual content, applicable classification and back link are the baseline. Summary, images, dates, process, reflection, headings and TOC are optional according to available material. Existing template sections are examples, not mandatory fields. Remove unused sections and matching TOC links before publishing. Do not invent missing information.
