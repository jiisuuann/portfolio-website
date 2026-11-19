"""Export complete, unmodified portfolio pages for Revision 02.

Requires pypdfium2 and Pillow. Covers and portrait are deliberately preserved.
Page numbers are physical PDF pages (one-based), not inferred slide labels.
"""
from pathlib import Path
import hashlib
import json
import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'source/Jisu An_Portfolio.pdf'
EXPECTED_SHA256 = 'cc68f01df47f4fde6ff299ea2b41f4e4126e13d7931f44969f606350f7624def'
assert hashlib.sha256(SOURCE.read_bytes()).hexdigest() == EXPECTED_SHA256, 'Portfolio source changed; verify page numbering before exporting.'
doc = pdfium.PdfDocument(str(SOURCE))
assert len(doc) == 42
manifest = []
for slug, start, end in [('clucid', 19, 24), ('plort', 25, 31), ('planty', 32, 37)]:
    pages = []
    target = ROOT / 'public/projects' / slug / 'pages'
    target.mkdir(parents=True, exist_ok=True)
    for number in range(start, end + 1):
        page = doc[number - 1]
        assert tuple(page.get_size()) == (1920, 1080)
        image = page.render(scale=1.5).to_pil().convert('RGB')
        file = target / f'page-{number:02}.webp'
        image.save(file, 'WEBP', quality=90, method=6)
        pages.append({'src': '/' + str(file.relative_to(ROOT / 'public')), 'width': image.width, 'height': image.height, 'sourcePage': number})
    manifest.append({'slug': slug, 'pages': pages})
(ROOT / 'content/project-pages.json').write_text(json.dumps(manifest, indent=2) + '\n')
print('Exported 19 full pages: Clucid 19–24, Plort 25–31, Planty 32–37. No crops.')
