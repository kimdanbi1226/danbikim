# S13 — Interaction and motion

Added centralized 120ms feedback, 180ms normal/page durations and easing; normal duration is reserved for future components. Hover is limited to fine hover-capable pointers. Buttons and navigation have pressed feedback; linked cards change border on hover/focus within; filter controls use paint-only transitions. Active navigation underline remains reserved and unchanged on hover. No scaling, layout movement, delayed click or hidden initial content.

Native cross-document View Transitions are progressive enhancement on supporting browsers only, with opt-in navigation and 180ms root transition. The header is separately named to avoid header interpolation; footer follows normal document flow. No JS interception of links, history manipulation, or forced scrolling. Reduced-motion preference disables CSS transitions and opts out of page transitions. Actual browser support and visual behavior require QA; unsupported browsers retain native navigation.

Fixed fragment focus restoration to distinguish the brand Home link from the Home nav link (same URL). No new external dependency, no changes to page HTML or final branding. Test pointer hover, touch pressed states, keyboard Tab/Enter, radio arrow keys, reduced motion, Back/Forward, direct navigation, and fragment replacement. Source checks are not browser tests.
