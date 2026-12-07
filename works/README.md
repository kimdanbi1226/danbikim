# Works — portfolio content contract

Publish only approved professional material and clearly labeled job-relevant samples. Do not publish confidential client assets, internal records, private data, or unverified results. Keep personal AI experiments and personal product development in Lab; personal memories belong in Stories.

## Type
- professional: 실제 실무 프로젝트. Identify the role and actual contribution, distinguishing team output from individual work.
- sample: 직무 샘플. Explicitly label self-initiated/practice material; do not imply a client, commercial engagement or actual business outcome.

## List card (illustrative markup only)
Create an independent works/{slug}.html detail page in S11 or later before adding a real link. Use unique lowercase hyphenated slugs. Example:

```html
<article class="content-card grid-card work-card" data-type="sample">
  <div class="work-meta"><span class="tag">직무 샘플</span><span class="caption">직무 분야</span></div>
  <h3><a href="./works/approved-slug.html">승인된 프로젝트 제목</a></h3>
  <p class="work-role">담당 역할: 실제 기여 내용</p>
  <p class="muted">승인된 요약</p>
</article>
```

Optional: approved thumbnail with alt and dimensions, actual project period and tools. Update static result count and hide empty state when publishing the first card, so no-JS fallback remains accurate. Keep newest or selected priority order explicit. No fake cards are included on the page.

## Detail format (S17 simplified)
One item per page; title, classification, actual content and back link. Add role, process, outcomes, technical details, images, dates or updates only where relevant and verified. Retain existing relative paths, data-page, data-detail, and public-content safeguards. Long case studies are optional, not required.

## S11 reusable template
Copy `_template.html` to an approved slug in this same directory. Replace all instructional text, metadata, optional cover placeholder and breadcrumb label; remove the template notice and noindex meta only when ready to publish. Keep data-page and data-detail, shared shell, relative paths and detail.css. Verify all links before adding a card to the list and optionally Home. The template is public source, unlisted and noindex, not private storage. Do not put drafts or secrets in it.

## S17 simplified item-first format
One experience, work or project per detail page. Title, actual content, applicable classification and back link are the baseline. Summary, images, dates, process, reflection, headings and TOC are optional according to available material. Existing template sections are examples, not mandatory fields. Remove unused sections and matching TOC links before publishing. Do not invent missing information.
