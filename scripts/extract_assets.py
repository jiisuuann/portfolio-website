"""Reproduce published WebP crops from the unchanged, private portfolio PDF.

Requires pypdfium2, Pillow, and pypdf. Coordinates are PDF points, top-left
origin, on the original 1920 × 1080 pages. No generated or reference imagery.
"""
from pathlib import Path
from io import BytesIO
import json
import pypdfium2 as pdfium
from PIL import Image, ImageOps
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "source/Jisu An_Portfolio.pdf"
# slug, name, source page, crop box; covers use a separate 4:3 crop.
ASSETS = [
    ("clucid", "hero", 19, (550, 125, 1920, 1030)),
    ("clucid", "research", 20, (600, 80, 1840, 1000)),
    ("clucid", "experience", 21, (0, 100, 1920, 900)),
    ("clucid", "search", 22, (70, 0, 1840, 900)),
    ("clucid", "growth", 23, (680, 290, 1920, 1080)),
    ("clucid", "community", 24, (70, 60, 1840, 910)),
    ("plort", "hero", 25, (560, 150, 1870, 1030)),
    ("plort", "research", 26, (600, 80, 1840, 1000)),
    ("plort", "interaction", 27, (600, 65, 1840, 1000)),
    # The source has an unrelated Clucid header above this artwork; omit it.
    ("plort", "objects", 28, (0, 150, 1920, 1080)),
    ("plort", "app", 29, (550, 0, 1920, 1080)),
    ("plort", "connected", 30, (0, 0, 1920, 1080)),
    ("plort", "identity", 31, (650, 80, 1840, 1000)),
    ("planty", "hero", 32, (540, 0, 1920, 1080)),
    ("planty", "strategy", 33, (600, 80, 1840, 1000)),
    ("planty", "collateral", 34, (0, 0, 1920, 1080)),
    ("planty", "packaging", 35, (0, 0, 1920, 1080)),
    ("planty", "website", 36, (0, 0, 1920, 1080)),
    ("planty", "signage", 37, (0, 0, 1920, 1080)),
]

doc = pdfium.PdfDocument(str(SOURCE))
manifest = []
for slug, name, page, box in ASSETS:
    scale = 1.5
    rendered = doc[page - 1].render(scale=scale).to_pil().convert("RGB")
    cropped = rendered.crop(tuple(round(v * scale) for v in box))
    cropped.thumbnail((2400, 2000), Image.Resampling.LANCZOS)
    target = ROOT / "public/projects" / slug / f"{name}.webp"
    target.parent.mkdir(parents=True, exist_ok=True)
    cropped.save(target, "WEBP", quality=89, method=6)
    manifest.append({"path": "/" + str(target.relative_to(ROOT / "public")), "page": page,
                     "crop": list(box), "width": cropped.width, "height": cropped.height})
    if name == "hero":
        cover = ImageOps.fit(cropped, (1200, 900), Image.Resampling.LANCZOS)
        cover.save(target.with_name("cover.webp"), "WEBP", quality=88, method=6)
        manifest.append({"path": f"/projects/{slug}/cover.webp", "page": page,
                         "derivedFrom": f"/projects/{slug}/hero.webp", "width": 1200, "height": 900})

portrait = PdfReader(SOURCE).pages[1].images[0]
im = Image.open(BytesIO(portrait.data)).convert("RGB")
im.thumbnail((800, 1100), Image.Resampling.LANCZOS)
portrait_target = ROOT / "public/about/jisu-an.webp"
portrait_target.parent.mkdir(parents=True, exist_ok=True)
im.save(portrait_target, "WEBP", quality=90, method=6)
manifest.append({"path": "/about/jisu-an.webp", "page": 2,
                 "width": im.width, "height": im.height, "method": "embedded original image"})
(ROOT / "content/assets.json").write_text(json.dumps(manifest, indent=2) + "\n")
print(f"Exported {len(manifest)} published images.")
