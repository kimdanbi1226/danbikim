"""Dependency-free static QA. Run from any directory with Python 3."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
PAGES = [ROOT / p for p in ("index.html", "about.html", "stories.html", "works.html", "lab.html", "contact.html")]
PAGES += [p for section in ("stories", "works", "lab") for p in sorted((ROOT / section).glob("*.html"))]
FRAGMENTS = [ROOT / "components" / p for p in ("header.html", "footer.html")]
errors = []
class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.refs = []
        self.labels = []
        self.h1 = 0
        self.feed(path.read_text(encoding="utf-8"))
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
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
        elif url.fragment and target.suffix == ".html":
            dest = docs.get(target) or Document(target)
            if unquote(url.fragment) not in dest.ids:
                errors.append(f"{p}: missing anchor {ref}")
if not (ROOT / ".nojekyll").is_file():
    errors.append("Missing .nojekyll")
ET.parse(ROOT / "sitemap.xml")
print(f"Checked {len(PAGES)} pages, {len(FRAGMENTS)} fragments, {count} local references.")
for error in errors:
    print(error)
raise SystemExit(1 if errors else 0)
