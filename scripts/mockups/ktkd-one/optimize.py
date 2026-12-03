"""Convert rendered K-TKD One mockup PNGs to WebP for the portfolio."""
from pathlib import Path
from PIL import Image

here = Path(__file__).resolve().parent
src = here / ".render"
out = here.parents[1] / "source-assets" / "images" / "ktkd-one"
out.mkdir(parents=True, exist_ok=True)
for png in sorted(src.glob("*.png")):
    target = out / (png.stem + ".webp")
    Image.open(png).save(target, "WEBP", quality=86, method=6)
    print(f"{target.name}: {target.stat().st_size // 1024} KB")
