# S15 — Deployment preparation and QA

Repository: kimdanbi1226/danbikim, public, default branch main. Intended URL: https://kimdanbi1226.github.io/danbikim/. Publish main / (root) using Deploy from a branch. No build required; .nojekyll exists.

Static audit of S14 commit d848ad8: all nine HTML documents and two shared fragments retrieved, 206 local href/src references resolved against retrieved files, no unresolved references or local anchors, nine unique titles. Eleven CSS files and five JS modules retrieved. main.js imports existing components.js. This audit is source-level, not browser execution. Added scripts/check_site.py for repeatable local QA; script itself was not executed in the connected repository.

Deployment blocker: connected GitHub API actions do not expose Pages settings or Pages deployment control. Live URL fetch did not return a usable page. No confirmed successful deployment. Repository owner must verify Settings > Pages > Deploy from a branch > main > / (root) > Save. Then inspect Actions and open the live site. Do not mark S15 complete before deployment and browser checks.

Remaining QA: all nine documents at 320/360/390/480/600/768/900/1024/1440px; no horizontal overflow, fragment loading and fallback, filter behavior with real cards, keyboard focus, motion preference, screen reader and performance. Verify HTTP status and assets, no console errors, no broken links. Content, branding, translations, approved resume and contact data remain pending. Home-only indexing policy must be reviewed at publication.
