# S04 — Header, Navigation, Footer

Shared canonical fragments: components/header.html and footer.html. Each independent document has identical fallback markup (except relative paths and current navigation). Loader uses import.meta.url to resolve the repository root and validates the fragment before replacing it. No SPA interception; links navigate normally. Active top-level page uses aria-current=page; nested detail pages use aria-current=location. Active styling uses color and a reserved border, not weight or size. Keyboard focus is restored when a focused fallback link is replaced.

Desktop shell: centered six-item navigation, left brand and matching empty right column. Tablet/mobile: brand row and six-item navigation row, with three columns at <=300px. Existing 72px/112px header and 120px/112px footer min-height tokens retained; extreme widths or enlarged text may expand. Footer stays at document bottom, not fixed over content. Footer includes brand, copyright, About and Contact links. No unconfirmed contact or language switcher added.

When editing canonical fragments, update fallback markup in all six pages (and future detail documents) to preserve no-JS behavior and geometry. Page CSS must not override shell geometry. Source and commit verification are separate from live browser and Pages QA.
