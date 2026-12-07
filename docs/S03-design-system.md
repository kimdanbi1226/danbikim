# S03 — Shared design foundation

Status: implemented in CSS; browser QA and deployment pending.
Neutral palette is provisional, not final branding. No framework or external font request.

## Tokens
Typography (desktop/mobile, at default 16px root): display 56/36, H1 40/32, H2 28/24, H3 22/20, H4 18/18, body 16/16, lead 18/17, navigation 14/13 (12 at <=360px), caption 12/12. Heading line-height 1.25; body 1.7.
Spacing scale: 4,8,12,16,24,32,40,48,64,96px.
Content max 1200px; reading max 720px. Desktop/tablet/mobile gutters 48/32/20px, grid columns 12/8/4, card span 4; gaps 24/24/16px. Breakpoints 900 and 600px; narrow navigation adjustment at 360px.
Header inner min-height 72px desktop, 112px tablet/mobile (64px brand + 48px navigation); footer 120/112px. Borders add 1px. Footer is document-bottom, not viewport-fixed. Active menu reserves border space and does not change font weight.

## CSS layers
tokens.css: semantic values and responsive overrides.
base.css: semantic typography, reset, focus, media and text roles.
layout.css: container, page title, reading width, 12/8/4 grid, stack and section.
components.css: shell, button, card, media, tag and empty-state primitives.
pages/*.css: scope to body[data-page] and page content. Home display heading is the only current intentional H1 size exception. Do not override shared header/footer geometry in page CSS.

## Verification scope
Source checks and commit verification only. S04 will refine header/footer markup and loader. S12 and S15 include responsive/browser QA. Long text, zoom, font fallback and nested-page navigation require actual browser testing. No Chinese language switcher has been implemented in this static version.
