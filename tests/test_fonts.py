import hashlib
import json
import runpy
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PIPELINE = ROOT / "scripts/subset-cjk.py"


class ChineseFontCoverage(unittest.TestCase):
    def test_extracts_labels_and_entities(self):
        characters = runpy.run_path(str(PIPELINE))["page_characters"]
        markup = (
            '<img alt="上海" title="洋"><a aria-label="茶" aria-description="店">'
            '&#x5317;京，</a><input placeholder="订" value="购">'
            '<!--错--><script>错</script><style>错</style>'
        )
        self.assertEqual(characters(markup), set("上海洋茶店北京，订购"))

    def test_public_copy_is_covered_by_the_shipped_font(self):
        pipeline = runpy.run_path(str(PIPELINE))
        # The generator reads this character map back from the saved WOFF2.
        # Binding it to the bytes keeps the normal test suite dependency-free.
        cmap = json.loads(pipeline["COVERAGE"].read_text())
        font = pipeline["OUTPUT"].read_bytes()
        self.assertEqual(hashlib.sha256(font).hexdigest(), cmap["sha256"])
        covered = set(cmap["characters"])
        self.assertFalse(set(pipeline["PUNCTUATION"]) - covered)
        for tree in (ROOT, ROOT / "dist"):
            for page, markup in pipeline["public_markup"](tree):
                with self.subTest(tree=tree.name, page=page):
                    missing = pipeline["page_characters"](markup) - covered
                    self.assertFalse(missing, f"Regenerate Chinese font for {''.join(sorted(missing))!r}")
