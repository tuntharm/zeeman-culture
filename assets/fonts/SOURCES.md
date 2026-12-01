# Self-hosted fonts

All four WOFF2 files are subsets of the variable TTFs in [Google Fonts revision 3be84ec](https://github.com/google/fonts/tree/3be84ecb1cb6f259e6766badc72d86fcb28f5232/ofl). Each family's `LICENSE-*.txt` is the accompanying upstream SIL Open Font License 1.1, including its copyright notice. Subsetting retains the fonts' embedded licence text.

| Release file | Original | Variation axes |
| --- | --- | --- |
| `cormorant-garamond-latin-v1.woff2` | [Cormorant Garamond 4.001](https://github.com/google/fonts/blob/3be84ecb1cb6f259e6766badc72d86fcb28f5232/ofl/cormorantgaramond/CormorantGaramond%5Bwght%5D.ttf) | Weight 400–600 |
| `cormorant-garamond-italic-latin-v1.woff2` | [Cormorant Garamond Italic 4.001](https://github.com/google/fonts/blob/3be84ecb1cb6f259e6766badc72d86fcb28f5232/ofl/cormorantgaramond/CormorantGaramond-Italic%5Bwght%5D.ttf) | Weight 400–500 |
| `dm-sans-latin-v1.woff2` | [DM Sans 4.004](https://github.com/google/fonts/blob/3be84ecb1cb6f259e6766badc72d86fcb28f5232/ofl/dmsans/DMSans%5Bopsz,wght%5D.ttf) | Weight 400–600, optical size 9–40 |
| `noto-sans-sc-subset-v1.woff2` | [Noto Sans SC 2.004](https://github.com/google/fonts/blob/3be84ecb1cb6f259e6766badc72d86fcb28f5232/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf) | Weight 400–500 |

## Regeneration

Use Python with `fonttools==4.68.0` and `Brotli==1.2.0` in a virtual environment. The website serves the checked-in binaries. The normal website build and coverage tests need neither Python package.

Download the original from the pinned revision. Run the following for each Latin font with `source_ttf`, `maximum_weight` and `output_woff2` set according to the table. These ranges include Latin Extended-A, combining marks, punctuation, currency and the arrows used in links. Retaining the number features preserves Cormorant’s lining figures.

```sh
python -m fontTools.subset "$source_ttf" \
  --unicodes=0020-007E,00A0-017F,0300-036F,2000-206F,20A0-20CF,2122,2190-219F,2212 \
  --layout-features+=lnum,onum,pnum,tnum '--name-IDs=*' \
  --no-recalc-timestamp --flavor=woff2 --output-file=latin-fullweight.woff2
python -m fontTools.varLib.instancer latin-fullweight.woff2 "wght=400:400:$maximum_weight" \
  --update-name-table --no-recalc-timestamp -o "$output_woff2"
```

For Chinese, run the subsetter from the repository after installing the website’s Node dependencies. It checks the HTML sources and renders the homepage, maintenance and 404 templates. It collects Han and punctuation from page text, alternative text, titles, form labels and values, including HTML entities. It adds the common punctuation in the brief. The subsetter saves the character map it reads back from the final WOFF2 alongside its SHA-256 for the coverage test. The test also checks generated static routes when a build is present.

```sh
python scripts/subset-cjk.py '/path/to/NotoSansSC[wght].ttf'
python -m unittest discover -s tests -p test_fonts.py
```

Font responses use immutable caching. Increment the asset filename version and update the corresponding CSS or preload when replacing an already published file.
