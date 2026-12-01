"""Regenerate the site's Noto Sans SC WOFF2. See assets/fonts/SOURCES.md."""

import argparse
import hashlib
import json
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "assets/fonts/noto-sans-sc-subset-v1.woff2"
COVERAGE = ROOT / "tests/fixtures/noto-sans-sc-cmap.json"
PUNCTUATION = "，。！？、：；“”（）·"
# Han (including compatibility, supplementary and extensions), CJK punctuation,
# vertical and fullwidth forms. Match characters in mixed English/Chinese too.
CJK = re.compile(r"[\u2e80-\u2fff\u3000-\u303f\u31c0-\u31ef\u3400-\u4dbf"
                 r"\u4e00-\u9fff\uf900-\ufaff\ufe10-\ufe1f\ufe30-\ufe4f"
                 r"\uff01-\uff60\U00020000-\U0002ffff\U00030000-\U0003347f]")
TEXT_ATTRIBUTES = {"alt", "title", "placeholder", "value", "label", "aria-label",
                   "aria-description", "aria-valuetext", "aria-roledescription"}


class PageText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.characters = set()
        self.in_code = False

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style"}:
            self.in_code = True
        for name, value in attrs:
            if name in TEXT_ATTRIBUTES and value:
                self.characters.update(CJK.findall(value))

    def handle_endtag(self, tag):
        if tag in {"script", "style"}:
            self.in_code = False

    def handle_data(self, data):
        if not self.in_code:
            self.characters.update(CJK.findall(data))


def page_characters(markup):
    parser = PageText()
    parser.feed(markup)
    parser.close()
    return parser.characters


def public_pages(root):
    yield from sorted(root.glob("*.html"))
    for section in ("about", "contact", "journal", "privacy", "services", "studio", "work"):
        yield from sorted((root / section).rglob("*.html"))


def public_markup(root):
    for page in public_pages(root):
        yield str(page.relative_to(root)), page.read_text(encoding="utf-8")
    if root.resolve() == ROOT:
        # These responses use JS to compose HTML and have no static output file.
        renderer = """
            import { readFileSync } from 'node:fs';
            import { composeHomeOverview } from './lib/home-overview.mjs';
            import { maintenancePage, renderPage } from './lib/site.mjs';
            const read = file => readFileSync(file, 'utf8');
            const home = composeHomeOverview(read('index.html'), read('work/index.html'));
            const pages = {maintenance: maintenancePage(read('contact/index.html'))};
            for (const path of ['/', '/not-found/'])
                pages[path] = renderPage(path, [], {home}, {journalEnabled: false}).html;
            process.stdout.write(JSON.stringify(pages));
        """
        output = subprocess.check_output(["node", "--input-type=module", "-e", renderer],
                                         cwd=ROOT, text=True)
        yield from json.loads(output).items()


def main():
    from fontTools import subset
    from fontTools.ttLib import TTFont
    from fontTools.varLib.instancer import instantiateVariableFont

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Original Noto Sans SC variable TTF")
    parser.add_argument("--html-root", type=Path, default=ROOT, help="Website HTML tree")
    args = parser.parse_args()
    characters = set(PUNCTUATION)
    pages = list(public_markup(args.html_root))
    if not pages:
        parser.error(f"No website HTML in {args.html_root}")
    for _, markup in pages:
        characters.update(page_characters(markup))

    with TTFont(args.source, recalcTimestamp=False) as font:
        options = subset.Options()
        options.name_IDs = ["*"]
        subsetter = subset.Subsetter(options)
        subsetter.populate(text="".join(sorted(characters)))
        subsetter.subset(font)
        instantiateVariableFont(font, {"wght": (400, 400, 500)}, inplace=True,
                                updateFontNames=True)
        missing = characters - set(map(chr, font.getBestCmap()))
        if missing:
            parser.error(f"Original font lacks {''.join(sorted(missing))!r}")
        font.flavor = "woff2"
        font.save(OUTPUT)

    with TTFont(OUTPUT) as shipped:
        cmap = "".join(map(chr, sorted(shipped.getBestCmap())))
    digest = hashlib.sha256(OUTPUT.read_bytes()).hexdigest()
    COVERAGE.parent.mkdir(exist_ok=True)
    COVERAGE.write_text(json.dumps({"sha256": digest, "characters": cmap},
                                   ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{OUTPUT.name}: {OUTPUT.stat().st_size:,} bytes, {len(cmap)} code points")


if __name__ == "__main__":
    main()
