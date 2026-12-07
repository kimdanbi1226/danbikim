"""Dependency-free static QA. Run from any directory with Python 3."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import xml.etree.ElementTree as ET
import re
from urllib.parse import parse_qs

ROOT = Path(__file__).resolve().parents[1]
PAGES = [ROOT / p for p in ("index.html", "about.html", "stories.html", "works.html", "lab.html", "contact.html")]
PAGES += [p for section in ("stories", "works", "lab") for p in sorted((ROOT / section).glob("*.html"))]
FRAGMENTS = [ROOT / "components" / p for p in ("header.html", "footer.html")]
errors = []
NAV = ('home', 'about', 'stories', 'works', 'lab', 'contact')
release_match = re.search(r'export const release = "([^"]+)"', (ROOT / 'assets/js/components.js').read_text(encoding='utf-8'))
release = release_match.group(1) if release_match else None
if not release:
    errors.append('Missing release identifier')
class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.refs = []
        self.labels = []
        self.h1 = 0
        self.nav = []
        self.feed(path.read_text(encoding="utf-8"))
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and a.get("data-nav"):
            self.nav.append((a["data-nav"], a.get("aria-current")))
        if tag == "h1":
            self.h1 += 1
        if "id" in a:
            if a["id"] in self.ids:
                errors.append(f"{self.path}: duplicate ID {a['id']}")
            self.ids.add(a["id"])
        for key in ("href", "src"):
            if a.get(key):
                self.refs.append(a[key])
        if a.get("aria-labelledby"):
            self.labels.extend(a["aria-labelledby"].split())
        if tag == "img" and "alt" not in a:
            errors.append(f"{self.path}: image without alt")
docs = {p: Document(p) for p in PAGES + FRAGMENTS}
count = 0
for p, doc in docs.items():
    if p in PAGES and doc.h1 != 1:
        errors.append(f"{p}: expected one H1")
    if p in PAGES or p.name == 'header.html':
        if tuple(n for n, _ in doc.nav) != NAV:
            errors.append(f'{p}: inconsistent main navigation')
        if p in PAGES:
            expected = 'home' if p.name == 'index.html' else (p.parent.name if p.parent != ROOT else p.stem)
            active = [(n, state) for n, state in doc.nav if state]
            expected_state = 'page' if p.parent == ROOT else 'location'
            if active != [(expected, expected_state)]:
                errors.append(f'{p}: incorrect active navigation')
    for label in doc.labels:
        if label not in doc.ids:
            errors.append(f"{p}: missing label target {label}")
    for ref in doc.refs:
        url = urlsplit(ref)
        if url.scheme or url.netloc:
            continue
        count += 1
        if url.path.startswith("/"):
            errors.append(f"{p}: root-relative path {ref}")
            continue
        target = (p.parent / unquote(url.path)).resolve() if url.path else p
        if not target.is_relative_to(ROOT) or not target.is_file():
            errors.append(f"{p}: missing local target {ref}")
        elif url.path and target.suffix in (".html", ".css", ".js") and parse_qs(url.query).get("v") != [release]:
            errors.append(f"{p}: inconsistent release {ref}")
        elif url.fragment and target.suffix == ".html":
            dest = docs.get(target) or Document(target)
            if unquote(url.fragment) not in dest.ids:
                errors.append(f"{p}: missing anchor {ref}")
if not (ROOT / ".nojekyll").is_file():
    errors.append("Missing .nojekyll")
ET.parse(ROOT / "sitemap.xml")
if release and f'./components.js?v={release}' not in (ROOT / "assets/js/main.js").read_text(encoding="utf-8"):
    errors.append("Shared module import release mismatch")
print(f"Checked {len(PAGES)} pages, {len(FRAGMENTS)} fragments, {count} local references.")
for error in errors:
    print(error)
raise SystemExit(1 if errors else 0)
