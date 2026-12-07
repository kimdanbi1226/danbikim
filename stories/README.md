# Stories — detail content contract

Only approved, public personal stories belong here. Do not commit unpublished/private drafts to this public repository. Categories are provisional:
- china-life: 중국 생활
- language-culture: 언어·문화
- memories: 개인 기록

Add a standalone stories/{slug}.html detail document in S11 or later and add a static article card to #stories-list in stories.html. Use a unique lowercase hyphenated slug. Example markup (illustrative only; do not publish placeholder facts):

```html
<article class="content-card grid-card story-card" data-category="china-life">
  <!-- Optional approved image, with meaningful alt and intrinsic dimensions. -->
  <div class="story-meta">
    <span class="tag">중국 생활</span>
    <time class="caption" datetime="YYYY-MM-DD">발행일</time>
  </div>
  <h3><a href="./stories/approved-slug.html">실제 제목</a></h3>
  <p class="muted">승인된 요약문</p>
</article>
```

Place cards in newest-first publication order. On adding the first card, update static count and set hidden on #stories-empty so the no-JS fallback is accurate. JS handles category filtering and live count. Use ../assets/ paths in detail pages and body data-page="stories". AI-reconstructed memory images must be explicitly marked as reconstructions; do not present as documentary photos. Korean/Chinese content can be added after translation decisions; no language switcher yet.

## S11 reusable template
Copy `_template.html` to an approved slug in this same directory. Replace all instructional text, metadata, optional cover placeholder and breadcrumb label; remove the template notice and noindex meta only when ready to publish. Keep data-page and data-detail, shared shell, relative paths and detail.css. Verify all links before adding a card to the list and optionally Home. The template is public source, unlisted and noindex, not private storage. Do not put drafts or secrets in it.

## S17 simplified item-first format
One experience, work or project per detail page. Title, actual content, applicable classification and back link are the baseline. Summary, images, dates, process, reflection, headings and TOC are optional according to available material. Existing template sections are examples, not mandatory fields. Remove unused sections and matching TOC links before publishing. Do not invent missing information.
